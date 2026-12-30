const tiktokHandle = '@indiscoverss';
const xHandle = '@indiscovers';

export const tiktokProfile = {
  id: 'tiktok',
  name: 'TikTok',
  handle: tiktokHandle,
  url: `https://www.tiktok.com/${tiktokHandle}`,
  hosts: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'],
};

export const xProfile = {
  id: 'twitter',
  name: 'Twitter / X',
  handle: xHandle,
  url: `https://x.com/${xHandle.slice(1)}`,
  hosts: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'],
};

export const xOrigin = 'https://platform.twitter.com';
export const xWidgetUrl = `${xOrigin}/embed/Tweet.html`;
export const xTimeoutMs = 15000;

export const carousel = {
  maxPosts: 3,
  intervalMs: 8000,
  visibilityThreshold: 0.5,
  swipeDistance: 40,
  swipeRatio: 1.4,
};
