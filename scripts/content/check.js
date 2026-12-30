import { readFile } from 'node:fs/promises';
import { checkUploads } from '../images/check-uploads.js';
import { checkDescriptions, checkPosts } from './validate.js';

async function readContent(name) {
  return JSON.parse(await readFile('src/content/' + name + '.json', 'utf8'));
}

const images = await checkUploads('public/uploads');
checkDescriptions(await readContent('descriptions'));
for (const platform of ['tiktok', 'x']) {
  checkPosts(platform, (await readContent(platform)).posts, images);
}
