import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './e2e',
  workers: 4,
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL,
    channel: 'msedge',
    viewport: { width: 1366, height: 768 },
    locale: 'id-ID',
    timezoneId: 'Asia/Jakarta',
    colorScheme: 'light',
    serviceWorkers: 'block',
    screenshot: 'only-on-failure',
  },
  globalSetup: './e2e/preview.js',
  projects: [
    { name: 'e2e', testMatch: '**/*.e2e.spec.js' },
    { name: 'a11y', testMatch: '**/a11y.spec.js' },
    {
      name: 'visual',
      testMatch: '**/visual.spec.js',
      fullyParallel: true,
      use: { launchOptions: { args: ['--disable-gpu'] } },
    },
  ],
});
