import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const homepage = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');

test('homepage links to both destinations under the GitHub Pages base path', () => {
  assert.match(homepage, /href="\/home\/products\/"/);
  assert.match(homepage, /href="\/home\/journal\/"/);
});

test('homepage headings do not rely on eyebrow labels', () => {
  assert.doesNotMatch(homepage, /class="fold-coordinate"/);
});

test('published pages use drawn arrow icons instead of text glyphs', async () => {
  const productIndex = await readFile(new URL('../dist/products/index.html', import.meta.url), 'utf8');
  const journalIndex = await readFile(new URL('../dist/journal/index.html', import.meta.url), 'utf8');

  assert.doesNotMatch(`${homepage}${productIndex}${journalIndex}`, /[↗←]/);
});

test('homepage uses honest empty states when no product or journal content exists', () => {
  assert.match(homepage, /No products have been published on this site yet\./);
  assert.match(homepage, /No journal posts are published yet\./);
  assert.doesNotMatch(homepage, /Replace with a verified product name/);
});

test('draft content templates are not published as product pages', async () => {
  await assert.rejects(
    readFile(new URL('../dist/products/_template/index.html', import.meta.url)),
    { code: 'ENOENT' },
  );
});

test('hovering navigation links preserves their layout position', async () => {
  const styles = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  const hoverRule = styles.match(
    /\.primary-nav a:hover,\s*\.site-footer > a:last-child:hover\s*\{([^}]*)\}/s,
  );

  assert.ok(hoverRule, 'navigation hover styles should be defined');
  assert.doesNotMatch(hoverRule[1], /\bposition\s*:/);
});
