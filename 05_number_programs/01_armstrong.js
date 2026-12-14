// Armstrong numbers (originals: Armstrong_3_digit.js, Armstrong_n_digit.js)
// An n-digit number is an Armstrong number when the sum of its digits, each
// raised to the power n, equals the number (153 = 1^3 + 5^3 + 3^3).
// The n-digit version covers the 3-digit one, so the two files are merged.
//
// Run: node 05_number_programs/01_armstrong.js 9474

export function isArmstrong(n) {
  if (!Number.isInteger(n) || n < 0) return false;
  const digits = String(n);
  const power = digits.length;
  let sum = 0;
  for (const d of digits) sum += Number(d) ** power;
  return sum === n;
}

export function armstrongNumbersUpTo(limit) {
  const found = [];
  for (let n = 0; n <= limit; n++) if (isArmstrong(n)) found.push(n);
  return found;
}

if (import.meta.main) {
  const n = Number(process.argv[2] ?? 153);
  console.log(`${n} is ${isArmstrong(n) ? '' : 'not '}an Armstrong number`);
  console.log('Armstrong numbers up to 10000:', armstrongNumbersUpTo(10000).join(', '));
}
