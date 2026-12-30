import { prepareXPost } from './x-embed.js';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { languages } from '../../src/config/site.js';
import { carousel } from '../../src/config/social.js';

// Use the same account and post URL patterns as the Pages CMS editor.
const { content } = parse(readFileSync('.pages.yml', 'utf8'));
const patterns = new Map(
  content
    .filter(({ name }) => name === 'tiktok' || name === 'x')
    .map(({ name, fields }) => {
      const posts = fields.find((field) => field.name === 'posts');
      const { pattern } = posts.fields.find((field) => field.name === 'url');
      if (!pattern) throw new Error('Missing URL pattern for ' + name);
      return [name, new RegExp(pattern)];
    }),
);

function requireText(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Invalid text: ' + field);
}

export function checkDescriptions(data) {
  for (const lang of Object.keys(languages)) {
    for (const key of ['intro', 'aboutText', 'contactText']) {
      requireText(data?.[lang]?.[key], lang + '.' + key);
    }
  }
}

export function checkPosts(platform, posts, images) {
  if (!Array.isArray(posts) || posts.length > carousel.maxPosts)
    throw new Error('Invalid posts: ' + platform);
  posts.forEach((post, index) => {
    const label = platform + ' #' + (index + 1);
    requireText(post?.title, label);
    if (post.titleEn != null && typeof post.titleEn !== 'string')
      throw new Error('Invalid translation: ' + label);
    if (post.visible != null && typeof post.visible !== 'boolean')
      throw new Error('Invalid visibility: ' + label);
    if (typeof post.url !== 'string' || !patterns.get(platform).test(post.url)) {
      throw new Error('Invalid post URL: ' + label);
    }
    if (platform === 'x') {
      try {
        prepareXPost(post);
      } catch (error) {
        throw new Error(label + ': ' + error.message, { cause: error });
      }
    }
    if (post.image != null && post.image !== '' && !images.has(post.image)) {
      throw new Error('Unknown thumbnail: ' + label);
    }
  });
}
