import { readFile, readdir } from 'node:fs/promises';
import sharp from 'sharp';
import { checkDescriptions, checkPosts } from './content.js';

const images = new Set();
const formats = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', webp: 'webp', gif: 'gif', avif: 'heif' };
for (const file of await readdir('public/uploads', { recursive: true, withFileTypes: true })) {
  if (file.isDirectory()) continue;
  const path = file.parentPath.replaceAll('\\', '/') + '/' + file.name;
  if (path === 'public/uploads/.gitkeep' && file.isFile()) continue;
  const ext = path.split('.').pop().toLowerCase();
  if (!file.isFile() || !Object.hasOwn(formats, ext) || /[?#%]/.test(path)) {
    throw new Error('Unsupported upload: ' + path);
  }
  const { format } = await sharp(path).metadata();
  if (format !== formats[ext]) throw new Error('Image format mismatch: ' + path);
  images.add(path.slice('public'.length));
}

async function readContent(name) {
  return JSON.parse(await readFile('src/content/' + name + '.json', 'utf8'));
}

checkDescriptions(await readContent('descriptions'));
for (const platform of ['tiktok', 'x']) {
  checkPosts(platform, (await readContent(platform)).posts, images);
}
