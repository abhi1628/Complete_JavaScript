// Leap year (original: leap_year.js)
// Divisible by 4, except centuries, unless divisible by 400.
//
// Run: node 02_control_flow/04_leap_year.js 2024

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

if (import.meta.main) {
  const years = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [1900, 2000, 2024, 2026];
  for (const y of years) console.log(`${y} is ${isLeapYear(y) ? '' : 'not '}a leap year`);
}
