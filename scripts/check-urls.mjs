// Run at the repository root after the static export.
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'parse5';

const origin = 'https://www.whisperofthehouse.com';
const hosts = new Set(['www.whisperofthehouse.com', 'whisperofthehouse.com']);
const errors = new Set();
const text = file => readFileSync(file, 'utf8');
const trailing = path => path !== '/' && path.endsWith('/');
function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(file);
    else if (entry.isFile()) yield file;
  }
}

function internal(raw, from) {
  try {
    const url = new URL(raw, origin + from);
    if (hosts.has(url.hostname)) return url;
  } catch {
    errors.add(from + ' invalid URL ' + raw);
  }
}

// Check literals before Next/Link gets a chance to normalize them.
// Ignore expressions, foreign origins, the home page and non-page directories.
const literal = /(?:\b(?:href|detailHref|gameHref)\b["']?\s*[:=]\s*\{?\s*["'\x60]|whisperGuide\(\s*["']|\]\()((?:https?:)?\/[^\s"'\x60){}]*)(?=["'\x60)])/gi;
const assets = new Set();
const pages = new Map();
for (const file of walk('out')) {
  const key = '/' + relative('out', file).split(sep).join('/');
  assets.add(key);
  if (!key.endsWith('.html')) continue;
  const path = key === '/index.html' ? '/' : key.slice(0, -5);
  if (path.endsWith('/index')) errors.add('Directory export ' + key);
  pages.set(path, { file, ids: new Set(), canonical: [] });
}

for (const dir of ['app', 'components', 'content', 'data', 'lib']) {
  for (const file of walk(dir)) {
    if (!/\.(?:[jt]sx?|mdx?)$/.test(file)) continue;
    const source = text(file);
    for (const m of source.matchAll(literal)) {
      const url = internal(m[1], '/');
      if (!url || !trailing(url.pathname) || !pages.has(url.pathname.slice(0, -1))) continue;
      const line = source.slice(0, m.index).split('\n').length;
      errors.add(file + ':' + line + ' trailing slash ' + m[1]);
    }
  }
}

const sitemap = new Set();
for (const [, value] of text('out/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(value);
  const path = url.pathname;
  if (value !== origin + path || trailing(path) || !pages.has(path) || sitemap.has(path)) {
    errors.add('Invalid or duplicate sitemap URL ' + value);
  }
  sitemap.add(path);
}
if (!sitemap.has('/')) errors.add('Missing sitemap root');

const redirects = new Map();
for (const line of text('out/_redirects').split(/\r?\n/)) {
  if (!line.trim() || line.trim().startsWith('#')) continue;
  const [from, to, status] = line.trim().split(/\s+/);
  if (/[:*]/.test(from)) continue;
  if (redirects.has(from)) errors.add('Duplicate redirect ' + from);
  redirects.set(from, { to, status });
}

// Protect only the migrated aliases. Do not derive migrations from new game slugs.
const games = ['home-design', 'papas-wingeria', 'steal-brainrot', 'vikings-an-archers-journey',
  'tree-house-maker', 'horseshoeing', 'panda-resort', 'puppet-master', 'blumgi-slime',
  'my-perfect-hotel', 'grow-a-garden'];
for (const slug of games) {
  const target = slug === 'home-design' ? '/play-online' : '/' + slug;
  for (const end of ['', '/']) {
    const key = '/play-online/' + slug + end;
    const rule = redirects.get(key);
    if (rule?.status !== '301' || rule.to !== target || redirects.has(target) || !pages.has(target)) {
      errors.add('Expected direct 301 ' + key + ' -> ' + target);
    }
  }
}

// Use the case-sensitive export inventory even on case-insensitive filesystems.
function checkImage(raw, path, source) {
  if (typeof raw !== 'string' || !raw) return;
  const url = internal(raw, path);
  if (!url) return;
  if (source === 'img') images++;
  else metadataImages++;
  if (!assets.has(decodeURIComponent(url.pathname))) {
    errors.add(path + ' missing image ' + raw + ' (' + source + ')');
  }
}

function checkSchemaImages(value, path, isImage = false) {
  if (Array.isArray(value)) {
    for (const item of value) checkSchemaImages(item, path, isImage);
  } else if (value && typeof value === 'object') {
    const imageObject = isImage || value['@type'] === 'ImageObject';
    for (const [key, item] of Object.entries(value)) {
      const image = ['image', 'thumbnailUrl', 'logo', 'primaryImageOfPage'].includes(key)
        || (imageObject && ['url', 'contentUrl'].includes(key));
      checkSchemaImages(item, path, image);
    }
  } else if (isImage) {
    checkImage(value, path, 'JSON-LD');
  }
}

const anchors = [];
let links = 0;
let images = 0;
let metadataImages = 0;
function visit(node, page, path) {
  if (node.tagName) {
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
    if (attrs.id) page.ids.add(attrs.id);
    if (node.tagName === 'a' && attrs.name) page.ids.add(attrs.name);
    if (node.tagName === 'link' && attrs.rel?.toLowerCase().split(/\s+/).includes('canonical')) {
      page.canonical.push(attrs.href);
    }
    if (node.tagName === 'img') checkImage(attrs.src, path, 'img');
    if (attrs.style) {
      for (const match of attrs.style.matchAll(/url\(\s*['"]?([^'"()\s]+)['"]?\s*\)/gi)) {
        checkImage(match[1], path, 'inline style');
      }
    }
    if (node.tagName === 'meta') {
      const key = attrs.property || attrs.name;
      if (/^(?:og:image(?::(?:url|secure_url))?|twitter:image(?::src)?)$/i.test(key)) {
        checkImage(attrs.content, path, key);
      }
    }
    if (node.tagName === 'link' && attrs.as === 'image' && attrs.rel === 'preload') {
      checkImage(attrs.href, path, 'preload');
    }
    if (node.tagName === 'script' && attrs.type === 'application/ld+json') {
      const raw = node.childNodes.map(child => child.value).join('');
      try {
        checkSchemaImages(JSON.parse(raw), path);
      } catch (error) {
        errors.add(path + ' invalid JSON-LD: ' + error.message);
      }
    }
    if (['a', 'area'].includes(node.tagName) && attrs.href) {
      const url = internal(attrs.href, path);
      if (url) {
        links++;
        if (trailing(url.pathname)) errors.add(path + ' trailing slash ' + attrs.href);
        const dest = redirects.get(url.pathname)?.to ?? url.pathname;
        if (!pages.has(dest) && !assets.has(decodeURIComponent(dest))) {
          errors.add(path + ' missing target ' + attrs.href);
        } else if (url.hash && pages.has(dest)) {
          anchors.push([path, dest, decodeURIComponent(url.hash.slice(1))]);
        }
      }
    }
  }
  for (const child of node.childNodes ?? []) visit(child, page, path);
}

for (const [path, page] of pages) {
  visit(parse(text(page.file)), page, path);
  const { canonical } = page;
  if (!sitemap.has(path) && !canonical.length) continue;
  const self = canonical[0] === origin + path || (path === '/' && canonical[0] === origin);
  if (canonical.length !== 1 || !self) errors.add(path + ' invalid canonical ' + JSON.stringify(canonical));
  if (sitemap.has(path) && redirects.has(path)) errors.add('Redirect in sitemap ' + path);
}
for (const [path, dest, id] of anchors) {
  if (!pages.get(dest).ids.has(id)) errors.add(path + ' missing anchor ' + dest + '#' + id);
}
console.log({ html: pages.size, sitemap: sitemap.size, links, anchors: anchors.length, images, metadataImages, errors: errors.size });
for (const message of errors) console.error(message);
if (errors.size) process.exitCode = 1;
