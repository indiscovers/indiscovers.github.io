import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const formats = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', webp: 'webp', gif: 'gif', avif: 'heif' };

export async function checkUploads(directory) {
  const images = new Set();
  for (const file of await readdir(directory, { recursive: true, withFileTypes: true })) {
    if (file.isDirectory()) continue;
    const path = join(file.parentPath, file.name);
    const name = relative(directory, path).replaceAll('\\', '/');
    if (name === '.gitkeep' && file.isFile()) continue;
    const ext = path.split('.').pop().toLowerCase();
    if (!file.isFile() || !Object.hasOwn(formats, ext) || /[?#%]/.test(name)) {
      throw new Error('Unsupported upload: ' + path);
    }
    const { format } = await sharp(path).metadata();
    if (format !== formats[ext]) throw new Error('Image format mismatch: ' + path);
    images.add('/uploads/' + name);
  }
  return images;
}
