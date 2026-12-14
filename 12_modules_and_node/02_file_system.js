// Reading and writing files with node:fs/promises
// Everything happens in a temporary folder that is removed at the end.
//
// Run: node 12_modules_and_node/02_file_system.js

import { mkdtemp, writeFile, readFile, appendFile, readdir, stat, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

export async function countLines(file) {
  const text = await readFile(file, 'utf8');
  return text.split('\n').filter(Boolean).length;
}

if (import.meta.main) {
  const dir = await mkdtemp(path.join(tmpdir(), 'js-fs-demo-'));
  try {
    const notes = path.join(dir, 'notes.txt');
    await writeFile(notes, 'first line\n');
    await appendFile(notes, 'second line\n');
    console.log('lines:', await countLines(notes));

    const data = path.join(dir, 'data.json');
    await writeFile(data, JSON.stringify({ visits: 3 }, null, 2));
    const parsed = JSON.parse(await readFile(data, 'utf8'));
    console.log('json visits:', parsed.visits);

    for (const name of await readdir(dir)) {
      const info = await stat(path.join(dir, name));
      console.log(`${name.padEnd(10)} ${info.size} bytes`);
    }

    try {
      await readFile(path.join(dir, 'missing.txt'));
    } catch (err) {
      console.log('missing file error code:', err.code);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
