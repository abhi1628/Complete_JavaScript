// Default, rest and destructured parameters
//
// Run: node 04_functions/02_parameters.js

export function greet(name = 'stranger', greeting = 'Hello') {
  return `${greeting}, ${name}!`;
}

export function average(...numbers) {
  if (numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

export function formatPrice({ amount, currency = 'INR', locale = 'en-IN' } = {}) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}

if (import.meta.main) {
  console.log(greet());
  console.log(greet('Abhi', 'Namaste'));
  console.log('average(2, 4, 9) =', average(2, 4, 9));
  console.log('average(...[1, 2]) =', average(...[1, 2]));
  console.log(formatPrice({ amount: 125000.5 }));
  console.log(formatPrice({ amount: 99.99, currency: 'USD', locale: 'en-US' }));
}
