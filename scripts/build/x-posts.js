import { prepareXPost } from '../content/x-embed.js';

export const xPosts = {
  name: 'x-posts',
  enforce: 'pre',
  transform(source, id) {
    if (!id.endsWith('/src/content/x.json')) return;
    return JSON.stringify({ posts: JSON.parse(source).posts.map(prepareXPost) });
  },
};
