import { test as base, expect } from '@playwright/test';

export { expect };
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    // Specific page mocks take precedence. Never forward unexpected external traffic.
    await page.context().route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin === baseURL) return route.continue();
      errors.push('Unexpected request to ' + url.origin);
      return route.abort();
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});
