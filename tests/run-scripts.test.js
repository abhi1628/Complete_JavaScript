// Runs every lesson script (NN_name.js in the numbered topic folders) and
// checks that it exits cleanly and prints something. Scripts with a
// "Requires: Node N+" header are skipped on older Node versions.
// Browser-only lessons (15_browser_dom) are syntax-checked instead.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const nodeMajor = Number(process.versions.node.split('.')[0]);

const topicDirs = (await readdir(root, { withFileTypes: true }))
  .filter((d) => d.isDirectory() && /^\d\d_/.test(d.name))
  .map((d) => d.name)
  .sort();

for (const dir of topicDirs) {
  const files = (await readdir(path.join(root, dir))).filter((f) => /^\d\d_.*\.js$/.test(f) && !f.endsWith('.test.js')).sort();
  for (const file of files) {
    const rel = `${dir}/${file}`;
    const source = await readFile(path.join(root, rel), 'utf8');
    const required = Number(/Requires: Node (\d+)\+/.exec(source)?.[1] ?? 0);
    const browserOnly = dir === '15_browser_dom';
    const skip = required > nodeMajor ? `needs Node ${required}+` : false;

    test(rel, { skip, timeout: 30_000 }, async () => {
      if (browserOnly) {
        await run(process.execPath, ['--check', rel], { cwd: root });
        return;
      }
      const { stdout } = await run(process.execPath, [rel], { cwd: root, timeout: 25_000 });
      assert.ok(stdout.trim().length > 0, `${rel} printed nothing`);
    });
  }
}

test('every browser lesson page loads a script that exists', async () => {
  const dir = path.join(root, '15_browser_dom');
  for (const page of (await readdir(dir)).filter((f) => f.endsWith('.html'))) {
    const html = await readFile(path.join(dir, page), 'utf8');
    for (const [, src] of html.matchAll(/<script[^>]+src="([^"]+)"/g)) {
      await assert.doesNotReject(readFile(path.join(dir, src)), `${page} -> ${src}`);
    }
  }
});
