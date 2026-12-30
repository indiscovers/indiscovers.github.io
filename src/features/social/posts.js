import { carousel } from '../../config/social.js';

export function visiblePosts({ posts, hosts }) {
  return posts
    .filter((post) => {
      if (!post.visible || !post.title?.trim() || !URL.canParse(post.url)) return false;
      const link = new URL(post.url);
      return link.protocol === 'https:' && hosts.includes(link.hostname);
    })
    .slice(0, carousel.maxPosts);
}
