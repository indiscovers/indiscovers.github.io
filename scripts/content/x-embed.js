import { parseFragment } from 'parse5';

function text(node) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'br') return '\n';
  if (!['p', 'a', 'span', 'strong', 'em'].includes(node.tagName)) return '';
  return node.childNodes.map(text).join('');
}

export function prepareXPost({ embed, ...post }) {
  if (embed == null || (typeof embed === 'string' && !embed.trim())) return post;
  if (typeof embed !== 'string') throw new Error('Invalid X embed');
  const quotes = parseFragment(embed).childNodes.filter((node) => node.tagName === 'blockquote');
  const quote = quotes[0];
  const classes = quote?.attrs.find((attr) => attr.name === 'class')?.value.split(/\s+/);
  if (quotes.length !== 1 || !classes?.includes('twitter-tweet')) {
    throw new Error('Expected one X Publish blockquote');
  }
  const anchor = quote.childNodes.findLast((node) => node.tagName === 'a');
  const href = anchor?.attrs.find((attr) => attr.name === 'href')?.value;
  const id = href?.match(
    /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/indiscovers\/status\/(\d+)\/?(?:[?#].*)?$/i,
  )?.[1];
  if (!id || new URL(post.url).pathname.split('/status/')[1]?.replace(/\/$/, '') !== id) {
    throw new Error('X embed must match the Indiscovers post URL');
  }
  const paragraph = quote.childNodes.find((node) => node.tagName === 'p');
  const excerpt = paragraph && text(paragraph).trim();
  if (!excerpt) throw new Error('Missing X embed text');
  return { ...post, embed: { id, excerpt } };
}
