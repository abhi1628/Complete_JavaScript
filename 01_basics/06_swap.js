// Swap two values without a third variable (original: swap.js)
// Array destructuring swaps in one line.
//
// Run: node 01_basics/06_swap.js left right

export function swap(a, b) {
  [a, b] = [b, a];
  return [a, b];
}

if (import.meta.main) {
  const [a = 'left', b = 'right'] = process.argv.slice(2);
  const [x, y] = swap(a, b);
  console.log(`Before: a = ${a}, b = ${b}`);
  console.log(`After:  a = ${x}, b = ${y}`);
}
