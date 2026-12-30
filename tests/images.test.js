import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { checkUploads } from '../scripts/images/check-uploads.js';

// Release file handles before removing temporary fixtures on Windows.
sharp.cache(false);

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'indiscovers-images-'));
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 3 }));
  return root;
}

test('upload validation checks file types, unsafe names and nested CMS paths', async (t) => {
  const root = await fixture(t);
  const png = await sharp({
    create: { width: 4, height: 4, channels: 4, background: 'transparent' },
  })
    .png()
    .toBuffer();
  await mkdir(join(root, 'covers'));
  await writeFile(join(root, '.gitkeep'), '');
  await writeFile(join(root, 'covers', 'Pixel (1).PNG'), png);
  assert.deepEqual(await checkUploads(root), new Set(['/uploads/covers/Pixel (1).PNG']));
  for (const name of ['bad%20file.png', 'bad#file.png', 'file.svg', 'jpg']) {
    const path = join(root, name);
    await writeFile(path, png);
    await assert.rejects(checkUploads(root), /Unsupported upload/);
    await rm(path);
  }
  await writeFile(join(root, 'wrong.jpeg'), png);
  await assert.rejects(checkUploads(root), /Image format mismatch/);
});

test('image build keeps PNG originals, alpha, aspect ratios and animated uploads', async (t) => {
  const root = await fixture(t);
  const uploads = join(root, 'dist', 'uploads');
  const assets = join(root, 'dist', 'assets');
  await mkdir(assets, { recursive: true });
  await mkdir(join(uploads, 'covers'), { recursive: true });
  const logo = await readFile('public/assets/logo.png');
  await writeFile(join(assets, 'logo.png'), logo);
  const png = await sharp({
    create: { width: 90, height: 160, channels: 4, background: '#ff000080' },
  })
    .png()
    .toBuffer();
  const portrait = join(uploads, 'covers', 'portrait.PNG');
  await writeFile(portrait, png);
  const landscape = join(uploads, 'landscape.jpeg');
  await sharp({
    create: { width: 1280, height: 720, channels: 3, background: 'blue' },
  })
    .jpeg({ quality: 100 })
    .toFile(landscape);

  const pixels = Buffer.from([255, 0, 0, 0, 0, 255]);
  const frames = sharp(pixels, { raw: { width: 1, height: 2, pageHeight: 1, channels: 3 } });
  const untouched = {
    'animated.gif': await frames
      .clone()
      .gif({ delay: [100, 200] })
      .toBuffer(),
    'animated.webp': await frames
      .clone()
      .webp({ delay: [100, 200] })
      .toBuffer(),
    'still.avif': await sharp(png).avif().toBuffer(),
  };
  for (const [name, bytes] of Object.entries(untouched)) {
    await writeFile(join(uploads, name), bytes);
  }
  assert.equal((await checkUploads(uploads)).size, 5);
  const script = fileURLToPath(new URL('../scripts/images/optimize.js', import.meta.url));
  execFileSync(process.execPath, [script], { cwd: root });

  const icon = await sharp(join(assets, 'logo.png')).metadata();
  assert.deepEqual([icon.width, icon.height, icon.hasAlpha], [128, 128, true]);
  assert.deepEqual(await readFile(portrait), png);
  const thumbnail = await sharp(portrait + '.webp').metadata();
  assert.deepEqual([thumbnail.width, thumbnail.height, thumbnail.hasAlpha], [90, 160, true]);
  const photo = await sharp(landscape).metadata();
  assert.deepEqual([photo.width, photo.height], [720, 405]);
  for (const [name, bytes] of Object.entries(untouched)) {
    const output = await readFile(join(uploads, name));
    assert.deepEqual(output, bytes);
    if (name.startsWith('animated')) assert.equal((await sharp(output).metadata()).pages, 2);
  }
});
