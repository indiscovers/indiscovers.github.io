import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDescriptions, checkPosts } from '../scripts/content/validate.js';

const image = '/uploads/Gambar (1).png';
const images = new Set([image]);
const post = { title: 'Game', url: 'https://x.com/indiscovers/status/123?s=20', image };

test('accepts existing CMS formats and optional thumbnails', () => {
  checkPosts('x', [post], images);
  checkPosts(
    'tiktok',
    [{ title: 'Video', url: 'https://www.tiktok.com/@indiscoverss/video/123' }],
    images,
  );
  checkPosts('x', [], images);
});

test('rejects wrong platforms, unrelated accounts and non-HTTPS URLs', () => {
  assert.throws(() => checkPosts('tiktok', [post], images), /URL/);
  for (const url of [
    'https://x.com/other/status/123',
    'http://x.com/indiscovers/status/123',
    'https://example.com',
  ]) {
    assert.throws(() => checkPosts('x', [{ ...post, url }], images), /URL/);
  }
});

test('only allows verified local thumbnails', () => {
  for (const path of [
    '/uploads/missing.png',
    '/uploads/../logo.png',
    'https://example.com/image.png',
  ]) {
    assert.throws(() => checkPosts('x', [{ ...post, image: path }], images), /thumbnail/);
  }
});

test('checks hidden posts and rejects malformed fields', () => {
  assert.throws(() => checkPosts('x', Array(4).fill(post), images), /posts/);
  assert.throws(() => checkPosts('x', [{ ...post, visible: false, title: ' ' }], images), /text/);
  assert.throws(() => checkPosts('x', [{ ...post, visible: 'false' }], images), /visibility/);
  assert.throws(() => checkPosts('x', [{ ...post, titleEn: 1 }], images), /translation/);
});

test('requires all three descriptions in both languages', () => {
  const id = { intro: 'Halo', aboutText: 'Tentang', contactText: 'Kontak' };
  checkDescriptions({ id, en: id });
  assert.throws(() => checkDescriptions({ id, en: { ...id, intro: ' ' } }), /en.intro/);
});
