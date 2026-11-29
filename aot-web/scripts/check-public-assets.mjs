import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const publicDirectory = join(projectRoot, 'public');
const sourceDirectory = join(projectRoot, 'src');
const assetPattern = /["'](\/(?:[^"']+\.(?:avif|gif|jpe?g|png|svg|webp)))["']/gi;

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  }));
  return nested.flat();
}

const publicFiles = new Set(
  (await filesIn(publicDirectory)).map((file) => `/${relative(publicDirectory, file).replaceAll('\\', '/')}`),
);
const sourceFiles = (await filesIn(sourceDirectory)).filter((file) => /\.(json|tsx?)$/.test(file));
const missing = [];

for (const file of sourceFiles) {
  const source = await readFile(file, 'utf8');
  for (const match of source.matchAll(assetPattern)) {
    const assetPath = match[1];
    if (!publicFiles.has(assetPath)) missing.push(`${relative(projectRoot, file)}: ${assetPath}`);
  }
}

if (missing.length) {
  console.error('Referenced public assets must exist with identical spelling and capitalization:\n' + missing.join('\n'));
  process.exitCode = 1;
} else {
  console.log('All referenced public assets exist with exact filename casing.');
}
