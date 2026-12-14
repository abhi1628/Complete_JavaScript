// Largest of three numbers (original: find_greater.js)
// The original used strict > comparisons, so 5, 5, 1 reported 1 as the
// greatest. Using >= fixes ties; Math.max is the idiomatic one-liner.
//
// Run: node 02_control_flow/03_largest_of_three.js 5 5 1

export function largestOfThree(a, b, c) {
  if (a >= b && a >= c) return a;
  if (b >= a && b >= c) return b;
  return c;
}

if (import.meta.main) {
  const [a = 5, b = 5, c = 1] = process.argv.slice(2).map(Number);
  console.log(`Largest of ${a}, ${b}, ${c} is ${largestOfThree(a, b, c)}`);
  console.log(`Math.max agrees: ${Math.max(a, b, c)}`);
}
