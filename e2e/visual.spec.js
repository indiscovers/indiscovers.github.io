import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { capture, sizes } from './capture.js';

const baseline = resolve('../indiscovers-visual-theme-switch');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
let hashes;
test.beforeAll(async () => {
  const manifest = await readFile(resolve(baseline, 'comparison.json'));
  expect(sha256(manifest)).toBe('af9517a90d938472e358872d1709ebd7da3b698f4603b08265f927dc585accd1');
  hashes = JSON.parse(manifest).sha256;
  expect(Object.keys(hashes)).toHaveLength(632);
  expect(sizes).toHaveLength(9);
});

for (const [width, height] of sizes) {
  for (const lang of ['id', 'en']) {
    for (const theme of ['light', 'dark']) {
      const key = `${width}x${height}-${lang}-${theme}`;
      test(key, async ({ page }, info) => {
        await page.setViewportSize({ width, height });
        const prefix = key + '\\';
        // The cross-origin iframe and blurred backdrop can paint on separate frames.
        // Wait for the exact PNG, without a pixel threshold or snapshot updates.
        const dir = await capture(page, info.outputPath(), lang, theme, async (name, take) => {
          await expect
            .poll(async () => sha256(await take()), { message: name, intervals: [100, 200, 300] })
            .toBe(hashes[prefix + name + '.png']);
        });
        const files = (await readdir(dir)).filter((f) => f.endsWith('.png')).sort();
        const expected = Object.keys(hashes)
          .filter((k) => k.startsWith(prefix))
          .map((k) => k.slice(prefix.length))
          .sort();
        expect(files).toEqual(expected);
        for (const file of files) {
          const hash = hashes[prefix + file];
          expect(sha256(await readFile(resolve(baseline, key, file))), 'Baseline ' + file).toBe(
            hash,
          );
          expect.soft(sha256(await readFile(resolve(dir, file))), file).toBe(hash);
        }
      });
    }
  }
}
