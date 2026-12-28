import { readdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// Only process Vite's output. The CMS keeps full-resolution originals.
async function resize(file, width, height) {
  const original = await readFile(file);
  const image = sharp(original)
    .autoOrient()
    .resize({ width, height, fit: 'inside', withoutEnlargement: true });
  const bytes = await (
    file.toLowerCase().endsWith('.png')
      ? image.png({ palette: true, compressionLevel: 9 })
      : image.jpeg({ quality: 84, mozjpeg: true })
  ).toBuffer();
  if (bytes.length < original.length) await writeFile(file, bytes);
}

await resize('dist/assets/logo.png', 128, 128);
for (const name of await readdir('dist/uploads', { recursive: true })) {
  if (/\.(png|jpe?g)$/i.test(name)) await resize(join('dist/uploads', name), 720, 480);
}
