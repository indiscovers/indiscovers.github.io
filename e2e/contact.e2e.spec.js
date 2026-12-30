import { test, expect } from './fixtures.js';

test('copy email and select it manually when clipboard permission is denied', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          if (window.copied) throw new Error('Permission denied');
          window.copied = text;
        },
      },
    });
  });
  await page.goto('/');
  const copy = page.getByRole('button', { name: 'Salin email' });
  await expect(copy).toHaveAttribute('type', 'button');
  const address = 'indiscovers@gmail.com';
  await expect(page.getByRole('link', { name: address })).toHaveAttribute(
    'href',
    'mailto:' + address,
  );
  await copy.click();
  await expect(page.getByText('Email berhasil disalin.')).toBeVisible();
  expect(await page.evaluate(() => window.copied)).toBe(address);
  await copy.click();
  await expect(page.getByText('Email dipilih. Salin secara manual.')).toBeVisible();
  expect(await page.evaluate(() => getSelection().toString())).toBe(address);
});

test('form validation, pending, failure, retry and reset', async ({ page, baseURL }) => {
  const pending = Promise.withResolvers();
  const submissions = [];
  await page.route('https://formspree.io/f/*', async (route) => {
    const request = route.request();
    submissions.push({ method: request.method(), body: request.postData() });
    await pending.promise;
    const json =
      submissions.length === 1 ? { errors: [{ message: 'Rejected' }] } : { ok: true, next: '/' };
    await route.fulfill({ json, headers: { 'access-control-allow-origin': baseURL } });
  });
  await page.goto('/');
  const name = page.getByLabel('Nama', { exact: true });
  const email = page.getByLabel('Alamat email');
  const message = page.getByRole('textbox', { name: /Pesan/ });
  const submit = page.getByRole('button', { name: 'Kirim Pesan' });
  await expect(submit).toHaveAttribute('type', 'submit');
  const status = page.locator('form').getByRole('status');
  await expect(submit).toBeDisabled();
  await message.fill('   ');
  await expect(submit).toBeDisabled();
  await message.fill('Halo');
  await expect(page.getByText('4 / 1000')).toBeVisible();
  await name.fill('   ');
  await submit.click();
  await expect(name).toBeFocused();
  await name.fill('Tes');
  await email.fill('invalid');
  await submit.click();
  await expect(email).toBeFocused();
  expect(submissions).toHaveLength(0);
  await email.fill('test@example.invalid');
  await submit.click();
  await expect(page.getByRole('button', { name: 'Mengirim…' })).toBeDisabled();
  await expect(message).not.toBeEditable();
  await expect(status).toHaveText('Mengirim…');
  pending.resolve();
  await expect(status).toContainText('Pesan belum terkirim');
  await expect(message).toHaveValue('Halo');
  await submit.click();
  await expect(status).toContainText('Pesan terkirim.');
  expect(submissions).toHaveLength(2);
  for (const entry of submissions) {
    expect(entry.method).toBe('POST');
    expect(entry.body).toContain('test@example.invalid');
    expect(entry.body).toContain('Halo');
  }
  for (const field of [name, email, message]) await expect(field).toHaveValue('');
  await expect(submit).toBeDisabled();
});
