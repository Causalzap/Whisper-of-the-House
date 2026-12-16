import { readFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createHash } from 'node:crypto';
import postcss from 'postcss';
import values from 'postcss-value-parser';
import sharp from 'sharp';

const imageFile = /\.(?:avif|webp|jpe?g|png|gif|svg|tiff?|ico)$/i;
const hosts = new Set(['www.whisperofthehouse.com', 'whisperofthehouse.com']);
const space = /[\t\n\f\r ]/;

// Consume the URL before scanning descriptors. Commas inside URLs (including
// data: payloads) are not separators. Check even malformed candidates.
export function* candidates(input) {
  let i = 0;
  while (i < input.length) {
    while (input[i] === ',' || space.test(input[i])) i++;
    const start = i;
    while (i < input.length && !space.test(input[i])) i++;
    const url = input.slice(start, i);
    if (url) yield url.replace(/,+$/, '');
    if (url.endsWith(',')) continue;
    let depth = 0;
    while (i < input.length) {
      const c = input[i++];
      if (c === '(') depth++;
      if (c === ')' && depth) depth--;
      if (c === ',' && !depth) break;
    }
  }
}

function cssUnescape(s) {
  return s.replace(/\\(?:([a-f0-9]{1,6})\s?|(\r\n|[\n\r\f])|(.))/gi,
    (_, hex, newline, literal) => hex ? String.fromCodePoint(Math.min(parseInt(hex, 16), 0x10ffff)) : literal ?? '');
}

export function imageGuard(assets, errors) {
  const stats = { images: 0, metadataImages: 0, responsive: 0, css: 0, emptyAlt: 0 };
  const targets = new Set();
  function check(raw, page, kind) {
    if (typeof raw !== 'string' || !raw.trim()) return;
    let path;
    try {
      const url = new URL(raw, 'https://www.whisperofthehouse.com' + page);
      if (!/^https?:$/.test(url.protocol) || !hosts.has(url.hostname)) return;
      if (/%2f|%5c/i.test(url.pathname)) throw Error('encoded separator');
      path = decodeURIComponent(url.pathname);
    } catch {
      errors.add(page + ' invalid image URL ' + raw + ' (' + kind + ')');
      return;
    }
    if (kind === 'img') stats.images++;
    else if (kind.endsWith('srcset')) stats.responsive++;
    else if (kind === 'CSS' || kind === 'inline style') stats.css++;
    else stats.metadataImages++;
    if (!assets.has(path)) errors.add(page + ' missing image ' + raw + ' (' + kind + ')');
    else targets.add(path);
  }

  function schema(value, page, image = false) {
    if (Array.isArray(value)) {
      for (const item of value) schema(item, page, image);
    } else if (value && typeof value === 'object') {
      const object = image || [value['@type']].flat().includes('ImageObject');
      for (const [key, item] of Object.entries(value)) {
        schema(item, page, ['image', 'thumbnail', 'thumbnailUrl', 'logo', 'primaryImageOfPage'].includes(key)
          || (object && ['url', 'contentUrl'].includes(key)));
      }
    } else if (image) check(value, page, 'JSON-LD');
  }

  function css(text, from, kind = 'CSS') {
    if (!/url\(/i.test(text)) return;
    try {
      postcss.parse(text, { from: undefined }).walkDecls(decl => {
        if (decl.prop.toLowerCase() === 'src' && decl.parent.name?.toLowerCase() === 'font-face') return;
        values(decl.value).walk(fn => {
          if (fn.type !== 'function' || fn.value.toLowerCase() !== 'url') return;
          const token = fn.nodes.length === 1 && fn.nodes[0].type === 'string'
            ? fn.nodes[0].value : values.stringify(fn.nodes).trim();
          const raw = cssUnescape(token);
          if (!raw || /^(?:#|data:|blob:)/i.test(raw)) return false;
          const name = raw.split(/[?#]/)[0];
          if (/\.(?:woff2?|ttf|otf|eot|mp[34]|webm|wav|ogg|css|js|pdf|html?)$/i.test(name)) return false;
          if (imageFile.test(name) || /^(?:background|border-image|mask|list-style|cursor|content|shape-outside|-webkit-mask)/i.test(decl.prop))
            check(raw, from, kind);
          return false;
        });
      });
    } catch (e) {
      errors.add(from + ' invalid CSS ' + e.message.slice(0, 180));
    }
  }

  function element(node, attrs, page) {
    const tag = node.tagName;
    if (tag === 'img') {
      if (!Object.hasOwn(attrs, 'alt')) errors.add(page + ' missing ALT ' + (attrs.src ?? attrs.srcset ?? ''));
      else if (attrs.alt === '') stats.emptyAlt++;
      if (attrs.src?.trim()) check(attrs.src, page, 'img');
      else if (!attrs.srcset?.trim()) errors.add(page + ' missing img source');
    }
    if (tag === 'img' || (tag === 'source' && node.parentNode?.tagName === 'picture') || tag === 'link') {
      const key = tag === 'link' ? 'imagesrcset' : 'srcset';
      for (const raw of candidates(attrs[key] ?? '')) check(raw, page, tag + ' ' + key);
    }
    if (attrs.style) css('x{' + attrs.style + '}', page, 'inline style');
    if (tag === 'style') css(node.childNodes.map(n => n.value).join(''), page);
    if (tag === 'meta') {
      const key = attrs.property || attrs.name;
      if (/^(?:og:image(?::(?:url|secure_url))?|twitter:image(?::src)?)$/i.test(key)) check(attrs.content, page, key);
    }
    if (tag === 'link' && attrs.as?.toLowerCase() === 'image' && /\bpreload\b/i.test(attrs.rel)) check(attrs.href, page, 'preload');
    if (tag === 'script' && attrs.type === 'application/ld+json') {
      try { schema(JSON.parse(node.childNodes.map(n => n.value).join('')), page); }
      catch (e) { errors.add(page + ' invalid JSON-LD: ' + e.message); }
    }
  }
  return { css, element, targets, stats };
}

const hash = data => createHash('sha256').update(data).digest('hex');
const version = 'raw-v1/sharp-' + sharp.versions.sharp;

// Content-addressed proof of a successful full decode. Every build hashes every
// file. A change invalidates a small bucket, including on extension changes.
// To reproduce the table from scratch run node scripts/check-urls.mjs --rebuild-image-proof.
export async function inspectImages(root, assets, targets, errors, legacy = {}, proof = {}) {
  const groups = new Map();
  const next = { version, groups: {} };
  const stats = { files: 0, decoded: 0, verifiedByHash: 0, knownFormatDifferences: 0 };
  const jobs = [];
  for (const path of new Set([...assets].filter(p => imageFile.test(p)).concat([...targets]))) {
    const file = join(root, path);
    const digest = hash(readFileSync(file));
    const ext = extname(path).slice(1).toLowerCase();
    const expected = ({ jpg: 'jpeg', tif: 'tiff' })[ext] ?? ext;
    const item = { path, file, digest, expected };
    stats.files++;
    if (Object.hasOwn(legacy, path)) {
      jobs.push(item); // always decode the historic mismatches, log each one
      continue;
    }
    const bucket = digest.slice(0, 2);
    if (!groups.has(bucket)) groups.set(bucket, []);
    groups.get(bucket).push(item);
  }
  for (const bucket of [...groups.keys()].sort()) {
    const items = groups.get(bucket);
    const fingerprint = hash(JSON.stringify(items.map(i => [i.digest, i.expected]).sort()));
    next.groups[bucket] = fingerprint;
    if (proof.version === version && proof.groups?.[bucket] === fingerprint) stats.verifiedByHash += items.length;
    else jobs.push(...items);
  }
  async function worker() {
    while (jobs.length) {
      const { path, file, digest, expected } = jobs.pop();
      try {
        const pipeline = sharp(readFileSync(file), { animated: true, failOn: 'warning' });
        const meta = await pipeline.metadata();
        await pipeline.raw().toBuffer();
        stats.decoded++;
        const actual = meta.format === 'heif' && meta.compression === 'av1' ? 'avif' : meta.format;
        if (actual === expected) continue;
        const message = path + ' format mismatch: ' + actual + ' vs ' + expected;
        if (legacy[path]?.sha256 === digest && legacy[path]?.format === actual) {
          stats.knownFormatDifferences++;
          console.warn('[historical format] ' + message);
        } else errors.add(message);
      } catch (e) {
        errors.add(path + ' decode failed: ' + e.message);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  return { stats, proof: errors.size ? null : next };
}
