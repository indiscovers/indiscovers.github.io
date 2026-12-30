import axe from 'axe-core';
import { test, expect } from './fixtures.js';

for (const [width, height] of [
  [390, 844],
  [1366, 768],
]) {
  for (const lang of ['id', 'en']) {
    for (const theme of ['light', 'dark']) {
      test(`axe · ${width} · ${lang} · ${theme}`, async ({ page }, info) => {
        await page.setViewportSize({ width, height });
        await page.goto('/');
        const id = page.getByRole('button', { name: 'ID — Bahasa Indonesia', exact: true });
        const en = page.getByRole('button', { name: 'EN — English', exact: true });
        await expect(id).toHaveText('ID');
        await expect(en).toHaveText('EN');
        if (theme === 'dark') await page.getByRole('switch', { name: 'Mode gelap' }).click();
        if (lang === 'en') await en.click();
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.mouse.move(0, 0);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(document.getAnimations().map((a) => a.finished));
        });
        await page.evaluate(axe.source);
        const result = await page.evaluate(async () => {
          const { passes, violations, incomplete } = await window.axe.run();
          return {
            passes: passes.map((rule) => rule.id),
            violations: violations.map((rule) => ({
              id: rule.id,
              nodes: rule.nodes.map((n) => [n.target, n.failureSummary]),
            })),
            incomplete: incomplete.map((rule) => ({
              id: rule.id,
              nodes: rule.nodes.map((n) => n.target),
            })),
          };
        });
        await info.attach('axe.json', {
          body: JSON.stringify(result, null, 2),
          contentType: 'application/json',
        });
        if (result.incomplete.length) {
          console.log(
            info.title,
            'manual review:',
            result.incomplete.map((rule) => rule.id).join(', '),
          );
        }
        expect(result.violations).toEqual([]);
        expect(result.passes).toContain('label-content-name-mismatch');
      });
    }
  }
}
