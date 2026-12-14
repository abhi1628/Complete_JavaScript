// Command line arguments with node:util parseArgs
// This replaces prompt() from the browser versions of the original programs.
//
// Run: node 12_modules_and_node/03_process_and_cli_args.js --name Asha --times 2 --shout

import { parseArgs } from 'node:util';

export function parse(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      name: { type: 'string', short: 'n', default: 'world' },
      times: { type: 'string', short: 't', default: '1' },
      shout: { type: 'boolean', default: false },
    },
  });
  return { ...values, times: Number(values.times), positionals };
}

if (import.meta.main) {
  const opts = parse(process.argv.slice(2));
  for (let i = 0; i < opts.times; i++) {
    const line = `Hello, ${opts.name}`;
    console.log(opts.shout ? line.toUpperCase() : line);
  }
  console.log('node', process.version, 'on', process.platform);
  console.log('HOME is set:', Boolean(process.env.HOME ?? process.env.USERPROFILE));
}
