// Even or odd (original: even_odd.js)
// n % 2 is -1 for negative odd numbers, so compare against 0, not 1.
//
// Run: node 02_control_flow/01_even_odd.js 7

export function parity(n) {
  if (!Number.isInteger(n)) throw new RangeError(`${n} is not an integer`);
  return n % 2 === 0 ? 'even' : 'odd';
}

if (import.meta.main) {
  const inputs = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [7, 10, -3, 0];
  for (const n of inputs) console.log(`${n} is ${parity(n)}`);
}
