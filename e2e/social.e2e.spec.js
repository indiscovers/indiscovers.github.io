import { test, expect } from './fixtures.js';
import { build } from 'vite';
import { carousel, xOrigin, xProfile } from '../src/config/social.js';
import tiktokContent from '../src/content/tiktok.json' with { type: 'json' };

const tiktokCount = Math.min(
  tiktokContent.posts.filter((post) => post.visible).length,
  carousel.maxPosts,
);
const tiktok = (page) => page.getByRole('group', { name: /TikTok ·/ });
const twitter = (page) => page.getByRole('group', { name: /Twitter/ });
const post = (group, index) => group.getByRole('button', { name: 'Buka konten ' + index });
const current = (group, index) =>
  expect(post(group, index)).toHaveAttribute('aria-current', 'true');

test('profiles stay visible with zero or one post and no carousel controls', async ({ page }) => {
  // Use the production entry and CSS without writing fixtures to the CMS or dist.
  const url = xProfile.url + '/status/123';
  const result = await build({
    logLevel: 'error',
    build: { write: false },
    plugins: [
      {
        name: 'social-test-content',
        enforce: 'pre',
        load(id) {
          if (id.endsWith('/src/content/tiktok.json')) return JSON.stringify({ posts: [] });
          if (id.endsWith('/src/content/x.json')) {
            return JSON.stringify({ posts: [{ visible: true, title: 'Satu game', url }] });
          }
        },
      },
    ],
  });
  const entry = result.output.find((file) => file.type === 'chunk' && file.isEntry);
  await page.route('**/assets/index-*.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: entry.code }),
  );
  await page.goto('/');
  const empty = page.locator('[data-platform="tiktok"]');
  await expect(empty.getByRole('link', { name: /TikTok/ })).toBeVisible();
  await expect(empty.getByRole('group')).toHaveCount(0);
  await expect(
    page.locator('[data-platform="twitter"]').getByRole('link', { name: /Profil/ }),
  ).toBeVisible();
  const single = twitter(page);
  await expect(single.getByRole('button')).toHaveCount(0);
  const link = single.getByRole('link', { name: /Satu game/ });
  await expect(link).toHaveAttribute('href', url);
  await link.press('ArrowRight');
  await expect(link).toBeFocused();
  await expect(link).toHaveAttribute('aria-hidden', 'false');
  await page.getByRole('button', { name: 'EN — English' }).click();
  await expect(link).toHaveAccessibleName(/Satu game.*Read on X/);
});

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
  await current(group, tiktokCount);
  await group.getByRole('button', { name: 'Konten berikutnya' }).click();
  await current(group, 1);
  await post(group, 2).click();
  await current(group, 2);
  await current(twitter(page), 1);
});

test('keyboard focus loops between manual links and the active X embed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const group = twitter(page);
  const embed = group.locator('[aria-hidden]:has([aria-haspopup=dialog])');
  await expect(embed).toHaveJSProperty('inert', true);
  await expect(group.locator('a[aria-hidden=true]')).toHaveAttribute('tabindex', '-1');
  await group.getByRole('link').press('ArrowLeft');
  await current(group, 3);
  const open = group.getByRole('button', { name: 'Lihat postingan' });
  await expect(open).toBeFocused();
  await expect(embed).toHaveJSProperty('inert', false);
  await expect(group.locator('a[aria-hidden=true][tabindex="-1"]')).toHaveCount(2);
  await page.keyboard.press('ArrowRight');
  await current(group, 1);
  await expect(group.getByRole('link')).toBeFocused();
  await expect(embed).toHaveJSProperty('inert', true);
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
      const next = tiktokCount === 2 ? 1 : 3;
      await current(group, next);
      await current(x, 1);
      await group.getByRole('link').hover();
      await page.clock.fastForward(8100);
      await current(x, 2);
      await current(group, next);
      await group.getByRole('link').focus();
      await page.mouse.move(1, 1);
      await page.clock.fastForward(8100);
      await current(x, 3);
      await current(group, next);
    },
  );
}

test('touch pauses autoplay and a backward swipe preserves the slide animation', async ({
  page,
}) => {
  await freeze(page);
  await page.goto('/');
  await page.mouse.move(1, 1);
  const group = tiktok(page);
  const slides = group.locator('[data-direction]');
  await page.locator('#social').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(slides).toBeInViewport({ ratio: 0.5 });
  await page.clock.runFor(64);
  await slides.dispatchEvent('touchstart', {
    touches: [{ identifier: 0, clientX: 10, clientY: 20 }],
  });
  await page.clock.runFor(64);
  await page.clock.fastForward(8100);
  await current(group, 1);
  await slides.dispatchEvent('touchend', {
    changedTouches: [{ identifier: 0, clientX: 50, clientY: 20 }],
  });
  await current(group, tiktokCount);
  await expect(slides).toHaveAttribute('data-direction', '-1');
  await expect(group.getByRole('link')).toHaveCSS('animation-duration', '0.35s');
  await expect(group.getByRole('link')).toHaveCSS('animation-timing-function', 'ease-out');
  await page.clock.runFor(64);
  await page.clock.fastForward(8100);
  await current(group, 1);
  await expect(slides).toHaveAttribute('data-direction', '1');
});

test('autoplay stops while the document is hidden and resumes on visibility change', async ({
  page,
}) => {
  await freeze(page);
  await page.goto('/');
  await page.mouse.move(1, 1);
  const group = tiktok(page);
  await page.locator('#social').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(group.getByRole('link')).toBeInViewport({ ratio: 0.5 });
  await page.clock.runFor(64);
  const setHidden = (hidden) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  await setHidden(true);
  await page.clock.runFor(64);
  await page.clock.fastForward(8100);
  await current(group, 1);
  await setHidden(false);
  await page.clock.runFor(64);
  await page.clock.fastForward(8100);
  await current(group, 2);
});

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
  await frame.evaluate((iframe, origin) => {
    const data = { 'twttr.embed': { method: 'twttr.private.resize', params: [{ height: 300 }] } };
    for (const [from, source] of [
      [origin, window],
      [location.origin, iframe.contentWindow],
    ]) {
      window.dispatchEvent(new MessageEvent('message', { origin: from, source, data }));
    }
  }, xOrigin);
  await expect(frame).toHaveAttribute('height', '1');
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
  await page.clock.fastForward(8100);
  await current(x, 3);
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
  await open.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(2, 2);
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();

  await page.getByRole('button', { name: 'EN — English' }).click();
  await x.getByRole('button', { name: 'View post' }).click();
  await expect(dialog.getByRole('status')).toHaveText('Loading post…');
  await expect(dialog.getByRole('link', { name: /Open X/ })).toBeVisible();
  await expect(frame).toHaveAttribute('src', /[?&]lang=en&/);
  await page.clock.fastForward(15001);
  await expect(dialog.getByRole('status')).toContainText('Could not load this post.');
  await expect(dialog.getByRole('link', { name: /Read on X/ })).toBeVisible();
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toBeHidden();
});
