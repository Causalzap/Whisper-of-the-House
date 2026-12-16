import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const expected = readFileSync('.node-version', 'utf8').trim()
const pages = process.env.CF_PAGES === '1'
console.log('[runtime]', process.version, process.platform, process.arch,
  process.env.npm_config_user_agent, process.env.CF_PAGES_BRANCH)
if (pages && (!process.env.CF_PAGES_BRANCH || process.versions.node !== expected))
  throw Error('Check Pages branch and pinned Node version before building')

// A missing optional native package must fail here, before Next can download a fallback.
const require = createRequire(import.meta.url)
if (process.platform === 'linux' && process.arch === 'x64' && process.report.getReport().header.glibcVersionRuntime) {
  for (const name of ['@next/swc-linux-x64-gnu', '@next/safe-image-optimization-linux-x64-gnu',
    '@tailwindcss/oxide-linux-x64-gnu', 'lightningcss-linux-x64-gnu', 'sharp']) {
    require(name)
    console.log('[native]', name, 'loaded')
  }
} else if (pages && process.platform === 'linux') {
  throw Error('Unexpected Linux runtime for Pages')
}
