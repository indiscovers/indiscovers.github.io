import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const origin = 'http://127.0.0.1:4173';
export const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
const screenshot = { animations: 'disabled', caret: 'hide' };
export async function capture(page, out, lang, theme, checkDialog) {
  const { width, height } = page.viewportSize();
  const key = [width + 'x' + height, lang, theme].join('-');
  const dir = resolve(out, key);
  await mkdir(dir);
  page.setDefaultTimeout(8000);
  const result = { key, requests: [], messages: [], posts: 0 };
  const t =
    lang === 'id'
      ? { nextPost: 'Konten berikutnya', sendError: 'Pesan belum terkirim', sent: 'Pesan terkirim' }
      : { nextPost: 'Next post', sendError: 'Message not sent', sent: 'Message sent' };
  const loc = (selector) => page.locator(selector);
  const click = (selector) => loc(selector).evaluate((el) => el.click());
  const path = (name) => resolve(dir, name + '.png');
  const view = async (name) => {
    const take = () => page.screenshot({ ...screenshot, path: path(name) });
    if (checkDialog && name.startsWith('x-')) await checkDialog(name, take);
    else await take();
  };
  page.on('pageerror', (e) => result.messages.push(e.message));
  page.on('console', (msg) => {
    if (['warning', 'error'].includes(msg.type())) result.messages.push(msg.text());
  });
  page.on('response', (r) => {
    if (r.url().startsWith(origin + '/'))
      result.requests.push([r.status(), r.url().slice(origin.length)]);
  });
  const release = Promise.withResolvers();
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.origin === 'https://platform.twitter.com') {
      return route.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><style>body{background:#eee;color:#333;font:16px monospace}</style><p>Mock X</p>',
      });
    }
    if (url.origin === 'https://formspree.io' && route.request().method() === 'POST') {
      result.posts++;
      await release.promise;
      const json =
        result.posts === 1 ? { errors: [{ message: 'Mock error' }] } : { ok: true, next: '/' };
      return route.fulfill({ json, headers: { 'Access-Control-Allow-Origin': origin } });
    }
    result.messages.push('Blocked ' + url.origin);
    return route.abort();
  });
  await page.clock.install({ time: new Date('2026-12-29T04:59:00Z') });
  await page.clock.pauseAt(new Date('2026-12-29T05:00:00Z'));
  await page.addInitScript(
    ([language, mode]) => {
      if (window === top) {
        localStorage.setItem('indiscovers-language', language);
        localStorage.setItem('indiscovers-theme', mode);
        // Freeze transitions before the first paint, including late scroll/reveal callbacks.
        const still = new CSSStyleSheet();
        still.replaceSync(
          '*,*::before,*::after { animation: none !important; transition: none !important; scroll-behavior: auto !important }',
        );
        document.adoptedStyleSheets = [still];
      }
    },
    [lang, theme],
  );
  await page.goto(origin);
  await loc('#hero-title').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) => {
        img.loading = 'eager';
        return img.decode();
      }),
    );
  });
  const settle = async () => {
    await page.waitForTimeout(60);
    await page.clock.runFor(64);
  };
  await settle();
  result.layout = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    theme: document.documentElement.dataset.theme,
    height: document.documentElement.scrollHeight,
    overflow: document.documentElement.scrollWidth - innerWidth,
    fonts: [...document.fonts].map((f) => f.family + ':' + f.status),
    links: [...new Set([...document.links].map((a) => a.getAttribute('href')))],
    missing: [...document.links]
      .filter(
        (a) => a.hash && a.origin === location.origin && !document.getElementById(a.hash.slice(1)),
      )
      .map((a) => a.hash),
  }));
  assert.equal(result.layout.lang, lang);
  assert.equal(result.layout.theme, theme);
  assert.ok(result.layout.fonts.every((f) => f.endsWith(':loaded')));
  // Extract from the same frame so the sticky header never covers a section.
  async function sections(selectors, saveFull = false) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await settle();
    const png = await page.screenshot({ ...screenshot, fullPage: true });
    if (saveFull) await writeFile(path('full'), png);
    const image = sharp(png);
    const meta = await image.metadata();
    for (const [name, selector] of Object.entries(selectors)) {
      const box = await loc(selector).boundingBox();
      const top = Math.max(0, Math.floor(box.y) - 5);
      const bottom = Math.min(meta.height, Math.ceil(box.y + box.height) + 5);
      await image
        .clone()
        .extract({ left: 0, top, width: meta.width, height: bottom - top })
        .png()
        .toFile(path(name));
    }
  }
  await sections(
    {
      header: 'header',
      hero: '[aria-labelledby=hero-title]',
      about: '#about',
      social: '#social',
      contact: '#contact',
      footer: 'footer',
      'form-empty': 'form',
    },
    true,
  );
  if (await loc('header [aria-expanded]').isVisible()) {
    await click('header [aria-expanded]');
    await loc('#mobile-navigation').waitFor();
    await view('menu');
    await page.keyboard.press('Escape');
    await loc('#mobile-navigation').waitFor({ state: 'hidden' });
  }
  await click('[data-platform=tiktok] button[aria-label="' + t.nextPost + '"]');
  await click('[data-platform=twitter] button[aria-label="' + t.nextPost + '"]');
  await sections({ 'carousel-second': '#social' });
  await click('[data-platform=twitter] button[aria-label="' + t.nextPost + '"]');
  await sections({ 'carousel-embed': '#social' });
  const open = '[aria-haspopup=dialog]';
  await loc(open).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settle();
  await click(open);
  // Wait for the mock document to paint its one-pixel loading frame.
  const frame = page.frameLocator('dialog[open] iframe');
  await frame.locator('p').waitFor();
  await loc('dialog img').evaluate((img) => img.decode());
  await settle();
  await view('x-loading');
  await page.clock.fastForward(15001);
  await loc('dialog [role=status] a').waitFor();
  // Reopen the mock widget with a controlled response from the iframe.
  async function openFrame(height) {
    await page.keyboard.press('Escape');
    await loc('dialog').waitFor({ state: 'detached' });
    await click(open);
    await frame.locator('p').evaluate(
      (_, args) => {
        parent.postMessage(
          { 'twttr.embed': { method: 'twttr.private.resize', params: [{ height: args.height }] } },
          args.origin,
        );
      },
      { height, origin },
    );
  }
  if (width > 960) {
    // Repaint the two-column backdrop after autoplay advances the adjacent slide.
    await openFrame(0);
    await loc('dialog [role=status] a').waitFor();
  } else {
    await settle();
  }
  await view('x-fallback');
  await openFrame(220);
  await loc('iframe[height="220"]').waitFor();
  await settle();
  await frame.locator('p').waitFor();
  await page.waitForTimeout(150); // Allow the cross-origin frame to paint after resize.
  await view('x-loaded');
  await click('dialog button');
  await loc('dialog').waitFor({ state: 'detached' });
  const submit = 'form [type=submit]';
  assert.ok(await loc(submit).isDisabled());
  await loc('[name=name]').fill('Test');
  await loc('input[name=email]').fill('invalid');
  await loc('textarea').fill('Indiscovers QA');
  await click(submit);
  assert.ok(await loc('input[name=email]:invalid').count());
  assert.equal(result.posts, 0);
  await sections({ 'form-invalid': 'form' });
  await loc('input[name=email]').fill('test@example.invalid');
  await loc('input[name=email]').blur();
  await click(submit);
  await loc('form[aria-busy=true]').waitFor();
  await sections({ 'form-sending': 'form' });
  release.resolve();
  await loc('form [role=status]').filter({ hasText: t.sendError }).waitFor();
  await sections({ 'form-error': 'form' });
  await click(submit);
  await loc('form [role=status]').filter({ hasText: t.sent }).waitFor();
  assert.equal(await loc('textarea').inputValue(), '');
  assert.equal(result.posts, 2);
  await sections({ 'form-sent': 'form' });
  await writeFile(resolve(dir, 'report.json'), JSON.stringify(result, null, 2));
  assert.equal(result.layout.overflow, 0, key);
  assert.deepEqual(result.layout.missing, [], key);
  assert.deepEqual(result.messages, [], key);
  assert.deepEqual(
    result.requests.filter(([status]) => status >= 400),
    [],
    key,
  );
  return dir;
}
