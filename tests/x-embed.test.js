import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { checkPosts } from '../scripts/content/validate.js';
import { prepareXPost } from '../scripts/content/x-embed.js';

const id = '2131941306893222154';
const url = 'https://x.com/indiscovers/status/' + id;
const post = { title: 'REPLACED', url: url + '?s=20', visible: true };
const embed = `<blockquote class="twitter-tweet"><p lang="in">Yak, REPLACED!<br><br>Game &amp; Android
<script>ignored()</script><img src="https://invalid.test/x"></p>&mdash; Indiscovers
<a href="${url}?ref_src=twsrc%5Etfw">December 13, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js"></script>`;

test('only X posts have an optional multiline embed field', () => {
  const { content } = parse(readFileSync('.pages.yml', 'utf8'));
  for (const name of ['x', 'tiktok']) {
    const field = content
      .find((item) => item.name === name)
      .fields.find((item) => item.name === 'posts')
      .fields.find((item) => item.name === 'embed');
    if (name === 'tiktok') assert.equal(field, undefined);
    else {
      assert.equal(field.type, 'text');
      assert.ok(!field.required);
    }
  }
});

test('blank embed preserves manual posts in mixed carousels', () => {
  for (const value of [undefined, null, '', '  \n']) {
    assert.deepEqual(prepareXPost({ ...post, embed: value }), post);
  }
  checkPosts('x', [post, { ...post, embed }], new Set());
});

test('keeps exact large post IDs and plain text only', () => {
  for (const host of ['x.com', 'twitter.com']) {
    const result = prepareXPost({ ...post, embed: embed.replace('x.com/', host + '/') });
    assert.deepEqual(result.embed, { id, excerpt: 'Yak, REPLACED!\n\nGame & Android' });
  }
});

test('rejects malformed, mismatched and unrelated embeds at build time', () => {
  for (const value of [
    true,
    {},
    url,
    embed + embed,
    embed.replace(id, '123'),
    embed.replace('indiscovers/', 'other/'),
    embed.replace('x.com/', 'x.com.invalid/'),
    embed.replace('https://x.com', 'http://x.com'),
  ]) {
    assert.throws(() => checkPosts('x', [{ ...post, embed: value }], new Set()), /x #1/);
  }
});
