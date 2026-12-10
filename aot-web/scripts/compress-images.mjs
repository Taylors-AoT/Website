import { mkdir, readdir } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const inputRoot = join(root, 'public');
const outputRoot = join(root, 'public', 'optimized');
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory() && entry.name !== 'optimized') {
      result.push(...await files(path));
    } else if (
      entry.isFile() &&
      extensions.has(path.slice(path.lastIndexOf('.')).toLowerCase())
    ) {
      result.push(path);
    }
  }

  return result;
}

for (const input of await files(inputRoot)) {
  const relativePath = relative(inputRoot, input).replaceAll('\\', '/');
  const output = join(
    outputRoot,
    relativePath.replace(/\.[^.]+$/, '.webp'),
  );

  await mkdir(dirname(output), { recursive: true });
  await sharp(input).webp({ quality: 88 }).toFile(output);

  console.log(`${relativePath} -> ${relative(outputRoot, output)}`);
} 