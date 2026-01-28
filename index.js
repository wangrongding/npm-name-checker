import npmName from 'npm-name';
import { readFile, appendFile } from 'node:fs/promises';
import { NameList } from './name-list.js';

const outputFile = new URL('./available-names.txt', import.meta.url);

let existing = '';
try {
  existing = await readFile(outputFile, 'utf8');
} catch (error) {
  if (error?.code !== 'ENOENT') {
    throw error;
  }
}

const existingList = new Set(
  existing
    .split(/\r?\n/)
    .map((name) => name.trim())
    .filter(Boolean)
);

for (const name of NameList) {
  const isAvailable = await npmName(name);
  console.log(`${isAvailable ? '🟢 available' : '🔴 taken'} ： ${name}`);

  if (isAvailable && !existingList.has(name)) {
    await appendFile(outputFile, `${name}\n`, 'utf8');
    existingList.add(name);
  }
}

