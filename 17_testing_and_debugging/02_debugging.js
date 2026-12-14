// Debugging tools
// console has more than log. For breakpoints, run
//   node --inspect-brk 17_testing_and_debugging/02_debugging.js
// and open chrome://inspect, or use the VS Code JavaScript debugger.
//
// Run: node 17_testing_and_debugging/02_debugging.js

import { inspect } from 'node:util';

if (import.meta.main) {
  const users = [
    { name: 'Asha', role: 'admin', logins: 42 },
    { name: 'Ravi', role: 'editor', logins: 7 },
  ];
  console.table(users);

  console.group('nested output');
  console.log('indented');
  console.groupEnd();

  console.time('sum loop');
  let total = 0;
  for (let i = 0; i < 1e6; i++) total += i;
  console.timeEnd('sum loop');

  const deep = { a: { b: { c: { d: { e: 'deep' } } } } };
  console.log('default depth:', deep);
  console.log('full depth:', inspect(deep, { depth: null, colors: false }));

  console.assert(total > 0, 'never printed because the assertion holds');
  const counter = () => console.count('counter');
  counter();
  counter();

  const err = new Error('where did this come from?');
  console.log('first stack frame:', err.stack.split('\n')[1].trim().replace(/file:\/\/.*[\\/]/, ''));
}
