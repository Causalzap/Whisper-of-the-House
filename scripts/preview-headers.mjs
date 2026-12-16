import { writeFileSync } from 'node:fs'

// Static Pages previews are public. Also isolate third-party embeds, which can
// initiate ad/analytics traffic independently of the site's layout.
if (process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH !== 'main') {
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "frame-src 'self'",
    "connect-src 'self'",
    "form-action 'self'",
  ].join('; ')
  writeFileSync('out/_headers', [
    '/*',
    '  X-Robots-Tag: noindex, nofollow',
    '  X-DNS-Prefetch-Control: off',
    '  Referrer-Policy: no-referrer',
    '  Content-Security-Policy: ' + policy,
    '',
  ].join('\n'), { flag: 'wx' })
}
