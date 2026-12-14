// Add two numbers (original: add_func.js)
// The original read both values with prompt(). Here they come from the
// command line, with defaults so the script always runs.
//
// Run: node 01_basics/05_add_numbers.js 12 30

export function add(a, b) {
  return a + b;
}

if (import.meta.main) {
  const [a = 12, b = 30] = process.argv.slice(2).map(Number);
  console.log(`The sum of ${a} and ${b} is ${add(a, b)}`);
}
