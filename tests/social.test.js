import test from 'node:test';
import assert from 'node:assert/strict';
import { carousel, tiktokProfile, xProfile } from '../src/config/social.js';
import { visiblePosts } from '../src/features/social/posts.js';

test('social cards exclude hidden, untitled, invalid and off-platform posts', () => {
  const video = { visible: true, title: 'Video', url: tiktokProfile.url + '/video/1' };
  const posts = [
    { ...video, visible: false },
    { ...video, title: ' ' },
    { ...video, url: 'invalid' },
    { ...video, url: 'http://www.tiktok.com/' },
    { ...video, url: xProfile.url + '/status/1' },
  ];
  assert.deepEqual(visiblePosts({ ...tiktokProfile, posts: [] }), []);
  assert.deepEqual(visiblePosts({ ...tiktokProfile, posts }), []);
  assert.deepEqual(visiblePosts({ ...tiktokProfile, posts: [...posts, video] }), [video]);
});

test('the post limit applies after filtering and keeps the original order', () => {
  const posts = Array.from({ length: carousel.maxPosts + 2 }, (_, i) => ({
    visible: i !== 0,
    title: 'Game ' + i,
    url: xProfile.url + '/status/' + i,
  }));
  assert.deepEqual(visiblePosts({ ...xProfile, posts }), posts.slice(1, carousel.maxPosts + 1));
});
