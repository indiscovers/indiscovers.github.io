import { test, expect } from './fixtures.js';

const tiktok = (page) => page.getByRole('group', { name: /TikTok ·/ });
const twitter = (page) => page.getByRole('group', { name: /Twitter/ });
const post = (group, index) => group.getByRole('button', { name: 'Buka konten ' + index });
const current = (group, index) =>
  expect(post(group, index)).toHaveAttribute('aria-current', 'true');

test('carousel arrows, dots, keyboard focus and wrapping', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const group = tiktok(page);
  await current(group, 1);
  const link = group.getByRole('link');
  const first = await link.getAttribute('href');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  await link.focus();
  await page.keyboard.press('ArrowRight');
  await current(group, 2);
  await expect(link).toBeFocused();
  await expect(link).not.toHaveAttribute('href', first);
  await page.keyboard.press('ArrowLeft');
  await current(group, 1);
  await expect(link).toHaveAttribute('href', first);
  await group.getByRole('button', { name: 'Konten sebelumnya' }).click();
  await current(group, 2);
  await group.getByRole('button', { name: 'Konten berikutnya' }).click();
  await current(group, 1);
  await post(group, 2).click();
  await current(group, 2);
  await current(twitter(page), 1);
});

test('touch swipe changes the visible post only for a horizontal gesture', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const group = tiktok(page);
  const link = group.getByRole('link');
  await link.scrollIntoViewIfNeeded();
  const session = await page.context().newCDPSession(page);
  const box = await link.boundingBox();
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  async function swipe(dx, dy) {
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + dx, y: y + dy }],
    });
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  await swipe(-25, 0);
  await current(group, 1);
  await swipe(-100, 4);
  await current(group, 2);
  await swipe(100, 0);
  await current(group, 1);
});

async function freeze(page) {
  await page.clock.install({ time: new Date('2026-12-29T04:59:00Z') });
  await page.clock.pauseAt(new Date('2026-12-29T05:00:00Z'));
}

for (const reduced of [false, true]) {
  test(
    reduced
      ? 'reduced motion starts paused and disables artwork motion'
      : 'autoplay pauses per platform on hover, focus and playback control',
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
      await freeze(page);
      await page.goto('/');
      const group = tiktok(page);
      const x = twitter(page);
      const art = page.getByRole('img', { name: /platformer/ });
      await expect(art).toHaveCSS('transition-duration', reduced ? '0s' : '0.35s');
      if (reduced) {
        await art.hover();
        await expect(art).toHaveCSS('transform', 'none');
        await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
      }
      await page.mouse.move(1, 1);
      await page.locator('#social').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
      await expect(group.getByRole('link')).toBeInViewport({ ratio: 0.5 });
      await expect(x.getByRole('link')).toBeInViewport({ ratio: 0.5 });
      await page.clock.runFor(64);
      await page.clock.fastForward(7800);
      await current(group, 1);
      await current(x, 1);
      await page.clock.fastForward(300);
      if (reduced) {
        await expect(group.getByRole('button', { name: /Putar otomatis/ })).toBeVisible();
        await current(group, 1);
        await current(x, 1);
        return;
      }
      await current(group, 2);
      await current(x, 2);
      await group.getByRole('button', { name: /Jeda putar otomatis/ }).click();
      await page.clock.fastForward(8100);
      await current(x, 3);
      await current(group, 2);
      await group.getByRole('button', { name: /^Putar otomatis/ }).click();
      await page.clock.fastForward(8100);
      await current(group, 1);
      await current(x, 1);
      await group.getByRole('link').hover();
      await page.clock.fastForward(8100);
      await current(x, 2);
      await current(group, 1);
      await group.getByRole('link').focus();
      await page.mouse.move(1, 1);
      await page.clock.fastForward(8100);
      await current(x, 3);
      await current(group, 1);
    },
  );
}

test('X dialog loads on demand, accepts frame resize and offers fallback on timeout', async ({
  page,
  baseURL,
}) => {
  await freeze(page);
  const requests = [];
  await page.route('https://platform.twitter.com/embed/Tweet.html?*', (route) => {
    requests.push(new URL(route.request().url()));
    return route.fulfill({ contentType: 'text/html', body: '<p>Mock X</p>' });
  });
  await page.goto('/');
  const x = twitter(page);
  await post(x, 3).click();
  const open = x.getByRole('button', { name: /Lihat postingan/ });
  await expect(open).toBeVisible();
  expect(requests).toHaveLength(0);
  await open.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
  await expect(dialog).toHaveCSS('animation-duration', '0.2s');
  await expect(dialog.getByRole('status')).toContainText('Memuat postingan');
  const frame = dialog.locator('iframe');
  await page
    .frameLocator('dialog iframe')
    .getByText('Mock X')
    .evaluate((el, origin) => {
      el.ownerDocument.defaultView.parent.postMessage(
        { 'twttr.embed': { method: 'twttr.private.resize', params: [{ height: 220 }] } },
        origin,
      );
    }, baseURL);
  expect(requests).toHaveLength(1);
  expect(requests[0].searchParams.get('lang')).toBe('id');
  await expect(frame).toHaveAttribute('height', '220');
  await expect(dialog.getByRole('status')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('html')).toHaveCSS('overflow', 'visible');
  await expect(open).toBeFocused();
  await open.click();
  await expect(dialog.getByRole('status')).toContainText('Memuat postingan');
  await page.clock.fastForward(15001);
  await expect(dialog.getByRole('link', { name: /Baca di X/ })).toHaveAttribute(
    'href',
    await x.getByRole('link', { name: /Buka X/ }).getAttribute('href'),
  );
  await expect(frame).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Tutup' }).click();
  await expect(dialog).toBeHidden();
});
