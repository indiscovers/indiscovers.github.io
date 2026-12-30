// Reproduce the Phase 0 matrix against the local production preview.
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { capture, sizes } from '../../e2e/capture.js';

const out = resolve(process.argv[2]);
await mkdir(out); // Never replace an existing baseline.
const browser = await chromium.launch({ channel: 'msedge', args: ['--disable-gpu'] });
const options = {
  deviceScaleFactor: 1,
  locale: 'id-ID',
  timezoneId: 'Asia/Jakarta',
  colorScheme: 'light',
  reducedMotion: 'no-preference',
  serviceWorkers: 'block',
};

try {
  console.log(browser.version());
  for (const [w, h] of sizes) {
    if (process.argv[3] && w !== Number(process.argv[3])) continue;
    await Promise.all(
      ['id', 'en'].flatMap((lang) =>
        ['light', 'dark'].map(async (theme) => {
          const page = await browser.newPage({ ...options, viewport: { width: w, height: h } });
          await capture(page, out, lang, theme);
          await page.close();
        }),
      ),
    );
  }
} finally {
  await browser.close();
}
