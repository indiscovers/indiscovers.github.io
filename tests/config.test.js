import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { siteUrl } from '../src/config/site.js';
import { carousel, tiktokProfile, xProfile } from '../src/config/social.js';
import { checkPosts } from '../scripts/content/validate.js';

test('robots and sitemap use the public site URL', () => {
  const robots = readFileSync('public/robots.txt', 'utf8');
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${siteUrl}sitemap.xml`));
  assert.ok(sitemap.includes(`<loc>${siteUrl}</loc>`));
});

test('CMS accepts the configured profiles and shares the carousel limit', () => {
  const { content } = parse(readFileSync('.pages.yml', 'utf8'));
  for (const [platform, profile, path] of [
    ['x', xProfile, '/status/123'],
    ['tiktok', tiktokProfile, '/video/123'],
  ]) {
    const { fields } = content.find(({ name }) => name === platform);
    const posts = fields.find(({ name }) => name === 'posts');
    assert.equal(posts.list.max, carousel.maxPosts);
    assert.ok(profile.hosts.includes(new URL(profile.url).hostname));
    checkPosts(platform, [{ title: 'Game', url: profile.url + path }], new Set());
  }
});
