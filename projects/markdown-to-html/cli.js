#!/usr/bin/env node
// Convert a Markdown file to a standalone HTML page.
//
//   node projects/markdown-to-html/cli.js README.md            # writes README.html
//   node projects/markdown-to-html/cli.js notes.md -o out.html
//   cat notes.md | node projects/markdown-to-html/cli.js -      # stdout
//   node projects/markdown-to-html/cli.js notes.md --watch     # rebuild on save

import { readFile, writeFile, watch } from 'node:fs/promises';
import { text } from 'node:stream/consumers';
import { parseArgs } from 'node:util';
import { toDocument, toHtml } from './markdown.js';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    output: { type: 'string', short: 'o' },
    fragment: { type: 'boolean', default: false },
    watch: { type: 'boolean', short: 'w', default: false },
    help: { type: 'boolean', short: 'h', default: false },
  },
});

const input = positionals[0];
if (values.help || !input) {
  console.log('usage: cli.js <file.md | -> [-o out.html] [--fragment] [--watch]');
  process.exit(values.help ? 0 : 1);
}

const render = (md) => (values.fragment ? toHtml(md) + '\n' : toDocument(md));

async function build() {
  const md = input === '-' ? await text(process.stdin) : await readFile(input, 'utf8');
  const html = render(md);
  const output = values.output ?? (input === '-' ? null : input.replace(/\.(md|markdown)$/i, '') + '.html');
  if (output) {
    await writeFile(output, html);
    console.log(`wrote ${output} (${html.length} bytes)`);
  } else process.stdout.write(html);
}

await build();
if (values.watch && input !== '-') {
  console.log(`watching ${input} (Ctrl+C to stop)`);
  for await (const _ of watch(input)) await build().catch((err) => console.error(err.message)); // eslint-disable-line no-unused-vars
}
