#!/usr/bin/env node
// Interactive calculator (REPL) or one-shot evaluation.
//
//   node projects/expression-calculator/cli.js
//   node projects/expression-calculator/cli.js "2^10 - sqrt(16)"
//   node projects/expression-calculator/cli.js --ast "1 + 2 * 3"

import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { calculate, formatNumber, parse, show, tokenize, CalcError, FUNCTIONS } from './calculator.js';

const HELP = `Operators: + - * / % ^ !   Assignment: x = 2 * pi
Functions: ${Object.keys(FUNCTIONS).join(', ')}
Commands:  :vars  :help  :quit`;

async function repl() {
  const env = new Map();
  const rl = readline.createInterface({ input: stdin, output: stdout, prompt: 'calc> ' });
  console.log('Expression calculator. Type :help for help, :quit to exit.');
  rl.prompt();
  for await (const line of rl) {
    const input = line.trim();
    if (input === ':quit' || input === ':q') break;
    if (input === ':help') console.log(HELP);
    else if (input === ':vars') {
      for (const [k, v] of env) console.log(`${k} = ${formatNumber(v)}`);
    } else if (input) {
      try {
        const result = calculate(input, env);
        env.set('ans', result);
        console.log(formatNumber(result));
      } catch (err) {
        if (!(err instanceof CalcError)) throw err;
        console.log(`error: ${err.message}`);
        if (err.position !== undefined) console.log(' '.repeat(err.position + 6) + '^');
      }
    }
    rl.prompt();
  }
  rl.close();
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (args[0] === '--ast') {
    console.log(show(parse(tokenize(args.slice(1).join(' ')))));
  } else if (args.length) {
    try {
      console.log(formatNumber(calculate(args.join(' '))));
    } catch (err) {
      console.error(`error: ${err.message}`);
      process.exitCode = 1;
    }
  } else {
    await repl();
  }
}
