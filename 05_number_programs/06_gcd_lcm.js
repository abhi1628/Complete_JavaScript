// GCD and LCM (original: lcm.js)
// The original counted up one by one from the larger number, which takes
// millions of steps for large coprime inputs. Euclid's algorithm is O(log n)
// and lcm(a, b) = a * b / gcd(a, b).
//
// Run: node 05_number_programs/06_gcd_lcm.js 12 18

export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

export function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

if (import.meta.main) {
  const [a = 12, b = 18] = process.argv.slice(2).map(Number);
  console.log(`gcd(${a}, ${b}) = ${gcd(a, b)}`);
  console.log(`lcm(${a}, ${b}) = ${lcm(a, b)}`);
  console.log('lcm of 1..20 =', Array.from({ length: 20 }, (_, i) => i + 1).reduce(lcm));
}
