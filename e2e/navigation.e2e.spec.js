import { test, expect } from './fixtures.js';

// Hit sticky controls where the user sees them, without scrolling them into view.
async function clickAtCenter(page, control) {
  await expect(control).toBeInViewport();
  const box = await control.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

async function navigate(page, link, id) {
  await page.evaluate(() => {
    window.scrollFinished = new Promise((resolve) =>
      document.addEventListener('scrollend', () => resolve(true), { once: true }),
    );
  });
  await clickAtCenter(page, link);
  await expect(page).toHaveURL(new RegExp('#' + id + '$'));
  await page.evaluate(() => window.scrollFinished);
  const section = page.locator('#' + id);
  await expect(section).toBeInViewport();
  const bounds = await section.boundingBox();
  const header = await page.getByRole('banner').boundingBox();
  expect(bounds.y).toBeGreaterThanOrEqual(header.height);
  expect(bounds.y).toBeLessThan(page.viewportSize().height / 3);
}

test('landing page, skip link, artwork and media kit', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Temukan game/i);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Ke isi utama' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const kit = page.getByRole('link', { name: 'Media Kit' });
  await expect(kit).toHaveAttribute('target', '_blank');
  await expect(kit).toHaveAttribute('href', '/assets/Indiscovers-Media-Kit.pdf');
  const pdf = await request.get('/assets/Indiscovers-Media-Kit.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  const art = page.getByRole('img', { name: /platformer/ });
  await art.hover({ position: { x: 24, y: 24 } });
  await expect(art).not.toHaveCSS('transform', 'none');
  await page.mouse.move(1, 1);
  await expect(art).toHaveCSS('transform', 'none');
});

test('language and theme persist across reloads', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const id = page.getByRole('button', { name: 'ID — Bahasa Indonesia' });
  const en = page.getByRole('button', { name: 'EN — English' });
  await expect(id).toHaveAttribute('aria-pressed', 'true');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await en.click();
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Discover great/i);
  await expect(en).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Enable light mode' }).click();
  await id.click();
  await expect(html).toHaveAttribute('lang', 'id');
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test('desktop anchors, active indicator and scroll progress', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  const nav = page.getByRole('navigation');
  const progress = page.locator('header + div');
  const initial = await header.boundingBox();
  await expect(progress).toHaveCSS('transform', 'matrix(0, 0, 0, 1, 0, 0)');
  for (const [name, id] of [
    ['Tentang', 'about'],
    ['Media Sosial', 'social'],
    ['Kontak', 'contact'],
  ]) {
    const link = nav.getByRole('link', { name });
    await navigate(page, link, id);
    await expect(link).toHaveAttribute('aria-current', 'location');
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
    await expect(nav.locator('span')).toHaveCSS('opacity', '1');
  }
  await page.keyboard.press('End');
  await expect(progress).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  const compact = await header.boundingBox();
  expect(compact.y).toBe(0);
  expect(compact.height).toBeLessThan(initial.height);
  await page.getByRole('link', { name: 'Kembali ke atas' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(nav.locator('[aria-current]')).toHaveCount(0);
});

test('mobile menu opens, dismisses and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /navigasi/ });
  const nav = page.getByRole('navigation');
  await toggle.click();
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('h1').click({ position: { x: 5, y: 5 } });
  await expect(nav).toBeHidden();
  await toggle.click();
  await navigate(page, nav.getByRole('link', { name: 'Media Sosial' }), 'social');
  await expect(nav).toBeHidden();
  await clickAtCenter(page, toggle);
  await expect(nav.getByRole('link', { name: 'Media Sosial' })).toHaveAttribute(
    'aria-current',
    'location',
  );
});
