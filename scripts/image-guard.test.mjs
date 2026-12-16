import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse } from 'parse5';
import sharp from 'sharp';
import { imageGuard, inspectImages } from './image-guard.mjs';

const assets = new Set(['/img/good.png', '/img/two words.png', '/img/图.png', '/img/a,b.png']);
function scan(html, css = '') {
  const errors = new Set();
  const guard = imageGuard(assets, errors);
  function walk(node) {
    if (node.tagName) guard.element(node, Object.fromEntries(node.attrs.map(a => [a.name, a.value])), '/game/guide');
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(parse(html));
  guard.css(css, '/styles/v1/site.css');
  return { errors: [...errors], ...guard };
}

for (const [name, html, pattern] of [
  ['missing image', '<img alt="" src="/x.png">', /missing image .*x\.png/],
  ['case', '<img alt="" src="/img/Good.png">', /Good\.png/],
  ['img width', '<img alt="" src="/img/good.png" srcset="../img/good.png 320w, /bad.png 960w">', /bad.png \(img srcset\)/],
  ['img density', '<img alt="" srcset="data:image/png;base64,AAAA 1x,/bad.png 1.5x">', /bad.png \(img srcset\)/],
  ['picture source', '<picture><source srcset="/img/good.png 1x, /bad.png 2x"><img alt="" src="/img/good.png"></picture>', /bad.png \(source srcset\)/],
  ['link set', '<link rel="preload" as="image" imagesrcset="/bad.webp 1x, /img/good.png 2x">', /bad.webp \(link imagesrcset\)/],
  ['preload', '<link rel="preload" as="image" href="../img/bad.png">', /bad.png \(preload\)/],
  ['OG', '<meta property="og:image" content="https://whisperofthehouse.com/bad.jpg">', /bad.jpg \(og:image\)/],
  ['Twitter', '<meta name="twitter:image" content="//www.whisperofthehouse.com/bad.jpg">', /bad.jpg \(twitter:image\)/],
  ['schema array', '<script type="application/ld+json">{"image":["/img/good.png","/bad.png"]}</script>', /bad.png \(JSON-LD\)/],
  ['ImageObject', '<script type="application/ld+json">{"@graph":[{"@type":"ImageObject","contentUrl":"/bad.png"}]}</script>', /bad.png \(JSON-LD\)/],
  ['missing alt', '<img src="/img/good.png">', /missing ALT/],
  ['bad encoding', '<img alt="" src="/img/%xx.png">', /invalid image URL/],
  ['encoded wrong case', '<img alt="" src="/img/%47ood.png">', /missing image/],
  ['inline style', '<i style="background:url(../bad.jpg)"></i>', /bad.jpg \(inline style\)/],
  ['style element', '<style>x{mask:url(../bad.svg#x)}</style>', /bad.svg#x \(CSS\)/],
]) test(name, () => {
  const { errors } = scan(html);
  assert.equal(errors.length, 1);
  assert.match(errors[0], pattern);
});

test('relative paths, fragments, encoded names, valid empty alt, responsive widths and density', () => {
  const result = scan(
    '<picture><source srcset="../img/good.png 400w, ../img/two%20words.png?x=1#hi 800w">' +
    '<img alt="" src="../img/good.png" srcset="/img/a,b.png 1x, /img/%E5%9B%BE.png 2x"></picture>' +
    '<link rel="preload" as="image" imagesrcset="../img/good.png, /img/good.png 2x">');
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.responsive, 6);
  assert.equal(result.stats.emptyAlt, 1);
  assert.deepEqual(result.targets, assets);
});
test('external, data, video source, font, comments and SVG fragments', () => {
  const result = scan('<img src="https://cdn.example.com/img.jpg" alt="landscape">' +
    '<video><source src="movie.mp4"></video><img alt="" srcset="data:image/png;base64,AAAA 1x, //cdn.example.org/2.jpg 2x">',
    '@font-face{src:url(../font.woff2)}/*url(/wrong.png)*/x{filter:url(#blur);background:url(data:image/png;base64,AAAA);content:"url(fake.png)"}');
  assert.deepEqual(result.errors, []);
  assert.equal(result.targets.size, 0);
});
test('CSS base is the stylesheet, including quoted paths, multiple backgrounds and query strings', () => {
  const { errors, stats } = scan('', 'x{background:url("../../img/two words.png?x=2#id"),url(../../img/good.png),url(../img/good.png)}');
  assert.equal(stats.css, 3);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /site.css missing image \.\.\/img\/good.png/);
});

test('proof invalidation, extension mismatch and truncated pixels despite a readable header', async t => {
  const root = mkdtempSync(join(tmpdir(), 'whisper-images-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const bytes = await sharp({ create: { width: 32, height: 32, channels: 3, background: 'red' } }).png().toBuffer();
  async function verify(name, content, proof, legacy) {
    writeFileSync(join(root, name), content);
    const errors = new Set();
    const r = await inspectImages(root, new Set([name]), new Set(), errors, legacy, proof);
    return { ...r, errors: [...errors] };
  }
  const original = await verify('/ok.png', bytes);
  assert.deepEqual(original.errors, []);
  assert.equal(original.stats.decoded, 1);
  assert.equal((await verify('/ok.png', bytes, original.proof)).stats.verifiedByHash, 1);
  const renamed = await verify('/bad.webp', bytes, original.proof);
  assert.match(renamed.errors[0], /format mismatch/);
  assert.equal(renamed.proof, null);
  const changed = await verify('/bad.webp', bytes, {}, { '/bad.webp': { sha256: 'old', format: 'png' } });
  assert.match(changed.errors[0], /format mismatch/);
  const broken = bytes.subarray(0, bytes.indexOf('IDAT') + 12);
  assert.equal((await sharp(broken).metadata()).width, 32);
  assert.match((await verify('/ok.png', broken, original.proof)).errors[0], /decode failed/);
});
