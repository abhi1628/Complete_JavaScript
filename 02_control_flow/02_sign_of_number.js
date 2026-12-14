// Positive, negative or zero (original: pos_neg.js)
// The original reported 0 as negative. Zero now has its own branch.
//
// Run: node 02_control_flow/02_sign_of_number.js -4

export function sign(n) {
  if (n > 0) return 'positive';
  if (n < 0) return 'negative';
  return 'zero';
}

if (import.meta.main) {
  const inputs = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [5, -4, 0];
  for (const n of inputs) console.log(`${n} is ${sign(n)}`);
}
