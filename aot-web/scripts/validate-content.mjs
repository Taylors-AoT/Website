import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dataRoot = join(root, 'src', 'data');

const requiredByFile = {
  'events.json': ['id', 'title', 'date', 'location', 'description'],
  'awards.json': ['id', 'title', 'year', 'description', 'imageUrl'],
  'collaborations.json': ['id', 'name', 'logoUrl', 'type'],
};

async function findJsonFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await findJsonFiles(path));
    } else if (entry.name.endsWith('.json')) {
      files.push(path);
    }
  }

  return files;
}

const errors = [];

for (const file of await findJsonFiles(dataRoot)) {
  let content;

  try {
    content = JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    errors.push(`${relative(root, file)}: invalid JSON`);
    continue;
  }

  const records = Array.isArray(content) ? content : [content];
  const filename = file.split(/[/\\]/).pop();
  const requiredFields = requiredByFile[filename] ?? [];
  const ids = new Set();

  records.forEach((record, index) => {
    if (!record || typeof record !== 'object') {
      errors.push(`${relative(root, file)}[${index}]: expected an object`);
      return;
    }

    for (const field of requiredFields) {
      if (
        typeof record[field] !== 'string' ||
        record[field].trim() === ''
      ) {
        errors.push(`${relative(root, file)}[${index}]: missing ${field}`);
      }
    }

    if (record.id) {
      if (ids.has(record.id)) {
        errors.push(`${relative(root, file)}[${index}]: duplicate id ${record.id}`);
      }

      ids.add(record.id);
    }

    if (record.date && Number.isNaN(Date.parse(record.date))) {
      errors.push(`${relative(root, file)}[${index}]: invalid date`);
    }
  });
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Content JSON validation passed.');
}