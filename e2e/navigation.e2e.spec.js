import { createHash } from 'node:crypto';
import { test, expect } from './fixtures.js';
import { siteName, siteUrl, storageKeys } from '../src/config/site.js';
import { tiktokProfile, xProfile, xWidgetUrl } from '../src/config/social.js';
import { formEndpoint } from '../src/config/contact.js';
import { translations } from '../src/i18n/index.js';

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
  await expect(kit).toHaveAttribute('rel', 'noopener noreferrer');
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

test('keyboard focus order and navigation from the hero to social and back home', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const browse = page.getByRole('link', { name: 'Lihat konten' });
  const home = page.getByRole('banner').getByRole('link', { name: 'Indiscovers, beranda' });
  await page.getByRole('main').focus();
  await page.keyboard.press('Tab');
  await expect(browse).toBeFocused();
  await expect(browse).toHaveAttribute('href', '#social');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Media Kit' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#social$/);
  await expect(page.locator('#social')).toBeInViewport();
  await home.press('Enter');
  await expect(page).toHaveURL(/#home$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});

test('production metadata, theme bootstrap and CSP match public settings', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(siteName);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', siteUrl);
  await expect(page.locator('meta[name="twitter:site"]')).toHaveAttribute(
    'content',
    xProfile.handle,
  );
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data)).toMatchObject({
    name: siteName,
    jobTitle: 'Game Content Creator',
    url: siteUrl,
    sameAs: [tiktokProfile.url, xProfile.url],
  });
  const policy = await page
    .locator('meta[http-equiv="Content-Security-Policy"]')
    .getAttribute('content');
  const bootstrap = await page.locator('head script:not([type])').textContent();
  expect(bootstrap).toContain(storageKeys.theme);
  const hash = createHash('sha256').update(bootstrap).digest('base64');
  expect(policy.split('; ')).toEqual([
    "default-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    `script-src 'self' 'sha256-${hash}' https://static.cloudflareinsights.com/beacon.min.js https://static.cloudflareinsights.com/beacon.min.js/`,
    `frame-src ${xWidgetUrl}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src ${formEndpoint} ${siteUrl}cdn-cgi/rum`,
  ]);
  expect(await page.locator('head').evaluate((head) => head.firstElementChild.httpEquiv)).toBe(
    'Content-Security-Policy',
  );
});

test('CSP allows Cloudflare Web Analytics to load and report metrics', async ({ page }) => {
  const beacon = 'https://static.cloudflareinsights.com/beacon.min.js';
  const rum = `${siteUrl}cdn-cgi/rum`;
  await page.route(rum, (route) => route.fulfill({ status: 204 }));
  await page.goto('/');
  for (const url of [beacon, `${beacon}/v123`]) {
    await page.route(url, (route) =>
      route.fulfill({
        contentType: 'application/javascript',
        body: `navigator.sendBeacon('${rum}', 'test')`,
      }),
    );
    const request = page.waitForRequest(rum);
    await page.addScriptTag({ url });
    expect((await request).method()).toBe('POST');
  }
});

test('invalid language falls back to Indonesian and share metadata stays Indonesian', async ({
  page,
}) => {
  await page.addInitScript((key) => localStorage.setItem(key, 'toString'), storageKeys.language);
  await page.goto('/');
  const description = page.locator('meta[name="description"]');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  await expect(description).toHaveAttribute('content', translations.id.description);
  await page.getByRole('button', { name: 'EN — English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(description).toHaveAttribute('content', translations.en.description);
  await expect(page.getByRole('img', { name: translations.en.artAlt })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Copy email' })).toHaveAttribute(
    'title',
    'Copy email',
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'id_ID');
  for (const [attribute, prefix] of [
    ['property', 'og'],
    ['name', 'twitter'],
  ]) {
    const meta = (key) => page.locator(`meta[${attribute}="${prefix}:${key}"]`);
    await expect(meta('description')).toHaveAttribute('content', translations.id.description);
    await expect(meta('title')).toHaveAttribute('content', siteName + ' — Temukan game indie seru');
    await expect(meta('image:alt')).toHaveAttribute(
      'content',
      siteName + ' dan logo pixel art di atas platform berlatar pegunungan',
    );
  }
});

test('language switching works when storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'EN — English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.getByRole('button', { name: 'ID — Bahasa Indonesia' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('language and theme persist across reloads', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const id = page.getByRole('button', { name: 'ID — Bahasa Indonesia' });
  const en = page.getByRole('button', { name: 'EN — English' });
  await expect(id).toHaveAttribute('aria-pressed', 'true');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await en.click();
  const theme = page.getByRole('switch', { name: 'Dark mode' });
  await expect(theme).not.toBeChecked();
  await theme.click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Discover great/i);
  await expect(en).toHaveAttribute('aria-pressed', 'true');
  await expect(theme).toBeChecked();
  await theme.press('Space');
  await expect(theme).not.toBeChecked();
  await id.click();
  await expect(html).toHaveAttribute('lang', 'id');
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test('theme switch commits a drag once and ignores short drags', async ({ page }) => {
  await page.goto('/');
  const theme = page.getByRole('switch', { name: 'Mode gelap' });
  const { x, y, width, height } = await theme.boundingBox();
  async function drag(from, to) {
    await page.mouse.move(x + from, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + to, y + height / 2, { steps: 4 });
    await page.mouse.up();
  }
  await drag(width / 4, width);
  await expect(theme).toBeChecked();
  await drag(width * 0.75, width * 0.6);
  await expect(theme).toBeChecked();
  await drag(width * 0.75, 0);
  await expect(theme).not.toBeChecked();
  await theme.press('Enter');
  await expect(theme).toBeChecked();
});

test('a touch drag can be cancelled or followed immediately by a tap', async ({ page }) => {
  await page.setViewportSize({ width: 378, height: 844 });
  await page.goto('/');
  const theme = page.getByRole('switch', { name: 'Mode gelap' });
  await page.evaluate(() => document.fonts.ready);
  const { x, y, width, height } = await theme.boundingBox();
  const session = await page.context().newCDPSession(page);
  const touch = (type, position) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: position == null ? [] : [{ x: x + width * position, y: y + height / 2 }],
    });
  for (const end of ['touchCancel', 'touchEnd']) {
    await touch('touchStart', 0.25);
    await touch('touchMove', 0.75);
    await touch(end);
    await expect(theme).toBeChecked({ checked: end === 'touchEnd' });
  }
  await touch('touchStart', 0.5);
  await touch('touchEnd');
  await expect(theme).not.toBeChecked();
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

test('anchors sharing the end of a short page retain the right indicator', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation');
  const progress = page.locator('header + div');
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 1366, height: height - 240 });
  await page.evaluate(() => scrollTo(0, 120));
  await expect(progress).toHaveCSS('transform', 'matrix(0.5, 0, 0, 1, 0, 0)');
  for (const id of ['contact', 'social']) {
    const link = nav.locator(`a[href="#${id}"]`);
    await clickAtCenter(page, link);
    await expect(page).toHaveURL(new RegExp('#' + id + '$'));
    await expect(link).toHaveAttribute('aria-current', 'location');
    await expect(progress).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  }
  await clickAtCenter(page, page.getByRole('button', { name: 'EN — English' }));
  await expect(nav.locator('[aria-current]')).toHaveAttribute('href', '#social');
  await expect
    .poll(() =>
      nav.evaluate((bar) => {
        const link = bar.querySelector('[aria-current]').getBoundingClientRect();
        const line = bar.querySelector('span').getBoundingClientRect();
        return Math.max(Math.abs(link.x - line.x), Math.abs(link.width - line.width));
      }),
    )
    .toBeLessThanOrEqual(1);
});

test('two targets reserve the last third of a short scroll for the first link', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation');
  // Keep the original layout while making the first anchor unavailable.
  await page.locator('#about').evaluate((section) => section.removeAttribute('id'));
  await page.setViewportSize({ width: 1365, height: 768 });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 1365, height: height - 240 });
  await expect(nav.getByRole('link')).toHaveCount(2);
  const active = nav.locator('[aria-current]');
  await page.evaluate(() => scrollTo(0, 144));
  await expect(page.locator('header + div')).toHaveCSS('transform', 'matrix(0.6, 0, 0, 1, 0, 0)');
  await expect(active).toHaveCount(0);
  await page.evaluate(() => scrollTo(0, 170));
  await expect(active).toHaveAttribute('href', '#social');
  await page.evaluate(() => scrollTo(0, 240));
  await expect(active).toHaveAttribute('href', '#contact');
});

test('a non-scrollable page handles missing sections in both menus', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 3600 });
  await page.goto('/');
  const nav = page.getByRole('navigation');
  await expect(page.locator('header + div')).toHaveCSS('transform', 'matrix(0, 0, 0, 1, 0, 0)');
  await page.locator('#social').evaluate((section) => section.remove());
  await expect(page.locator('header nav a[href="#social"]')).toHaveCount(0);
  await expect(nav.getByRole('link')).toHaveCount(2);
  for (const id of ['contact', 'about']) {
    const link = nav.locator(`a[href="#${id}"]`);
    await clickAtCenter(page, link);
    await expect(link).toHaveAttribute('aria-current', 'location');
    expect(await page.evaluate(() => scrollY)).toBe(0);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: /navigasi/ }).click();
  await expect(nav.getByRole('link')).toHaveCount(2);
  await navigate(page, nav.locator('a[href="#contact"]'), 'contact');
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
