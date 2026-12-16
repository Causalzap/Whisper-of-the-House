import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Pages Free. Keep these in sync with the verified project plan and Wrangler.
// https://github.com/cloudflare/workers-sdk/blob/main/packages/wrangler/src/pages/validate.ts
const limit = 20_000
const maxSize = 25 * 1024 * 1024
const rootOnly = new Set(['_redirects', '_headers', '_routes.json', '_worker.js', 'functions', '.wrangler'])
const anywhere = new Set(['.DS_Store', 'node_modules', '.git'])

export function inspect(root) {
  const files = []
  const skipped = []
  const invalid = []
  const digest = createHash('sha256')
  let bytes = 0
  let largest = 0
  if (!lstatSync(root).isDirectory()) throw Error('Expected a real export directory')
  function walk(dir, prefix = '') {
    for (const name of readdirSync(dir).sort()) {
      const path = join(dir, name)
      const key = prefix + name
      const stat = lstatSync(path)
      if (stat.isSymbolicLink()) throw Error('Unexpected symlink: ' + key)
      if (stat.isDirectory()) walk(path, key + '/')
      else if (stat.isFile()) files.push([key, path, stat.size])
      else throw Error('Unexpected file type: ' + key)
    }
  }
  walk(root)
  let count = 0
  for (const [key, path, size] of files) {
    const parts = key.split('/')
    const ignored = rootOnly.has(parts[0]) || parts.some(part => anywhere.has(part))
    if (ignored) skipped.push(key)
    else {
      count++
      bytes += size
      largest = Math.max(largest, size)
      if (size > maxSize) invalid.push(key)
    }
    if (['functions', '_worker.js'].includes(parts[0])) invalid.push(key)
    if (size <= maxSize) {
      const hash = createHash('sha256').update(readFileSync(path)).digest('hex')
      digest.update(JSON.stringify([key, size, hash]) + '\n')
    } else if (ignored) invalid.push(key)
  }
  if (!files.some(([key,, size]) => key === 'index.html' && size > 0)) invalid.push('Missing or empty index.html')
  return { raw: files.length, skipped, count, limit, remaining: limit - count, bytes, largest,
    invalid, digest: digest.digest('hex') }
}

// Supply only from an Owner-controlled release environment. Never commit an override.
// Approval binds to the exact already-built output, including control files.
export function decide(summary, approval, now = Date.now()) {
  const { count, invalid, digest } = summary
  if (invalid.length || count > limit || !Number.isSafeInteger(count) || count <= 0)
    return { level: 'BLOCK', exit: 1 }
  if (count < 19_000)
    return { level: count >= 18_000 ? 'HIGH' : count >= 16_000 ? 'WARN' : 'OK', exit: 0 }
  if (approval && summary.commit === approval.target) {
    const { mode, target, ticket, sha256, expires } = approval
    const ttl = Date.parse(expires) - now
    if (['owner', 'rollback'].includes(mode) && /^[0-9a-f]{40}$/.test(target ?? '') &&
        /^[A-Za-z0-9_.-]{3,80}$/.test(ticket ?? '') && sha256 === digest &&
        ttl > 0 && ttl <= 3600000) {
      return { level: 'EXCEPTION', mode, target, ticket, expires, exit: 0 }
    }
  }
  return { level: 'OWNER_REQUIRED', exit: 2 }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const summary = inspect(resolve('out'))
    const approval = JSON.parse(process.env.WHISPER_CAPACITY_APPROVAL || 'null')
    if (approval) {
      summary.commit = process.env.CF_PAGES_COMMIT_SHA ||
        execFileSync('git', ['rev-parse','HEAD'], { encoding: 'utf8' }).trim()
    }
    const result = decide(summary, approval)
    const log = result.level === 'OK' ? console.log : console.warn
    log('[pages-capacity]', JSON.stringify({ ...summary, ...result }))
    process.exitCode = result.exit
  } catch (error) {
    console.error('[pages-capacity] BLOCK:', error.message)
    process.exitCode = 1
  }
}
