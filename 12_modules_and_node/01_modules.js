// ES modules: import and export
// This repo uses ES modules everywhere ("type": "module" in package.json).
// Relative imports need the file extension.
//
// Run: node 12_modules_and_node/01_modules.js

import mean, { clamp, roundTo as round, PI2 } from './lib/math_utils.js';
import * as utils from './lib/math_utils.js';

if (import.meta.main) {
  console.log('mean([1, 2, 3, 4]) =', mean([1, 2, 3, 4]));
  console.log('clamp(15, 0, 10) =', clamp(15, 0, 10));
  console.log('round(PI2, 3) =', round(PI2, 3));
  console.log('namespace import keys:', Object.keys(utils).sort());

  // Dynamic import loads a module at runtime and returns a promise
  const { default: avg } = await import('./lib/math_utils.js');
  console.log('dynamic import works:', avg([10, 20]));

  console.log('this file:', import.meta.filename.split(/[\\/]/).slice(-2).join('/'));
}
