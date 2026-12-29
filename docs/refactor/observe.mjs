// Observations for the Phase 0 report. Use the same local tools as capture.mjs.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { writeFile } from 'node:fs/promises';

const tools = createRequire(resolve('../indiscovers-phase0-tools/package.json'));
const { chromium } = tools('playwright-core');
const axe = tools('axe-core');
const origin = 'http://127.0.0.1:4173';
const browser = await chromium.launch({ channel: 'msedge' });
const report = {
  browser: browser.version(),
  axe: axe.version,
  messages: [],
  scans: [],
  motion: [],
};

async function localPage(width, reducedMotion = 'no-preference') {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 768 },
    locale: 'id-ID',
    timezoneId: 'Asia/Jakarta',
    reducedMotion,
    serviceWorkers: 'block',
  });
  page.setDefaultTimeout(8000);
  page.on('pageerror', (error) => report.messages.push(error.message));
  page.on('console', (msg) => {
    if (['error', 'warning'].includes(msg.type())) report.messages.push(msg.text());
  });
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );
  return page;
}

async function scan(width) {
  const page = await localPage(width);
  await page.goto(origin);
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(axe.source);
  for (const lang of ['id', 'en']) {
    await page.locator('button[lang=' + lang + ']').click();
    for (const theme of ['light', 'dark']) {
      const toggle = page.locator('header > button[aria-pressed]');
      if ((await page.locator('html').getAttribute('data-theme')) !== theme) await toggle.click();
      await page.mouse.move(0, 0);
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
      const scan = await page.evaluate(async () => {
        const { violations, passes, incomplete } = await window.axe.run();
        return {
          passes: passes.length,
          incomplete: incomplete.map((v) => v.id),
          violations: violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => [n.target, n.failureSummary]),
          })),
        };
      });
      report.scans.push({ width, lang, theme, ...scan });
      console.log(
        width,
        lang,
        theme,
        scan.passes,
        scan.violations.map((v) => v.id),
      );
    }
  }
  await page.reload();
  await page.locator('button[lang=en][aria-pressed=true]').waitFor();
  const nav = width === 390 ? '#mobile-navigation' : 'nav:not([id])';
  if (width === 390) await page.locator('[aria-controls=mobile-navigation]').click();
  await page.locator(nav + ' [href="#social"]').click();
  await page.locator(nav + ' [href="#social"][aria-current]').waitFor({ state: 'attached' });
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
      },
    }),
  );
  await page.locator('#contact button[title]').click();
  const state = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    theme: document.documentElement.dataset.theme,
    hash: location.hash,
    copied: window.copied,
    feedback: document.querySelector('#contact [role=status]').textContent,
  }));
  report['navigation' + width] = state;
  await page.close();
}

async function motion(reducedMotion) {
  const page = await localPage(1366, reducedMotion);
  await page.clock.install({ time: new Date('2026-12-29T04:59:00Z') });
  await page.clock.pauseAt(new Date('2026-12-29T05:00:00Z'));
  await page.addInitScript(() => {
    const schedule = window.setTimeout;
    window.intervals = [];
    window.setTimeout = (fn, ms, ...args) => {
      if (ms === 8000) window.intervals.push(Date.now());
      return schedule(fn, ms, ...args);
    };
  });
  await page.goto(origin);
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const art = page.locator('img[src$="platformer.webp"]');
  const box = await art.boundingBox();
  await page.mouse.move(box.x + 40, box.y + 40);
  const data = {
    reducedMotion,
    shift: await art.evaluate((img) => img.parentElement.style.getPropertyValue('--shift-x')),
    timeline: [],
  };
  await page.mouse.move(1, 1);
  await page.evaluate(() =>
    document.querySelector('#social').scrollIntoView({ behavior: 'instant' }),
  );
  if (reducedMotion === 'no-preference') {
    await page.waitForFunction(() => window.intervals.length >= 2, null, { polling: 50 });
    await page.locator('#social[class*=revealIn]').waitFor();
  } else {
    await page.waitForTimeout(300);
  }
  data.intervals = await page.evaluate(() => window.intervals);
  // Seek CSS keyframes independently of the page's JavaScript timers.
  async function sample(selector) {
    return page.locator(selector).evaluate((el) =>
      el.getAnimations().map((animation) => {
        animation.pause();
        const duration = animation.effect.getTiming().duration;
        const opacity = [0, 0.5, 1].map((t) => {
          animation.currentTime = t * duration;
          return getComputedStyle(el).opacity;
        });
        animation.finish();
        return { duration, opacity };
      }),
    );
  }
  data.reveal = await sample('#social');
  const slides = page.locator('[data-platform=tiktok] [data-direction]');
  const record = async (label, ms) => {
    if (ms) await page.clock.fastForward(ms);
    await page.waitForTimeout(60);
    data.timeline.push([
      label,
      await page
        .locator('[data-direction]')
        .evaluateAll((groups) =>
          groups.map(
            (group) => [...group.children].findIndex((el) => el.ariaHidden === 'false') + 1,
          ),
        ),
    ]);
  };
  await record('start', 0);
  await record('before interval', 7800);
  await record('after interval', 300);
  data.slide = await sample('[data-platform=tiktok] [aria-hidden=false]');
  const playback = page.locator('[data-platform=tiktok] button[title]');
  data.button = await playback.getAttribute('title');
  if (reducedMotion === 'no-preference') {
    await playback.evaluate((el) => el.click());
    await record('pause TikTok', 8100);
    await playback.evaluate((el) => el.click());
    await record('resume TikTok', 8100);
    await slides.locator('[aria-hidden=false]').focus();
    await record('focus TikTok', 8100);
    await page.keyboard.press('ArrowRight');
    await page.clock.runFor(40);
    await record('arrow right', 0);
    data.focus = await page.evaluate(() => document.activeElement.href);
  }
  report.motion.push(data);
  console.log(data);
  await page.close();
}

try {
  for (const path of [
    '/assets/Indiscovers-Media-Kit.pdf',
    '/robots.txt',
    '/sitemap.xml',
    '/assets/indiscovers-share.png',
  ]) {
    const response = await fetch(origin + path);
    report[path] = [
      response.status,
      response.headers.get('content-type'),
      (await response.bytes()).length,
    ];
  }
  await motion('no-preference');
  await motion('reduce');
  for (const width of [390, 1366]) await scan(width);
  await writeFile(process.argv[2], JSON.stringify(report, null, 2), { flag: 'wx' });
} finally {
  await browser.close();
}
