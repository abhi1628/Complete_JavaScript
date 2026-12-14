// Strings and template literals
//
// Run: node 01_basics/03_strings_and_templates.js

export function initials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .map((part) => part[0].toUpperCase())
    .join('');
}

if (import.meta.main) {
  const first = 'Grace';
  const last = 'Hopper';
  console.log('Concatenation:', 'Hello, ' + first + ' ' + last);
  console.log(`Template:      Hello, ${first} ${last}`);
  console.log(`Expressions:   2 + 3 = ${2 + 3}`);
  console.log(`Multi-line:
    line one
    line two`);
  console.log('initials("grace brewster hopper") =', initials('grace brewster hopper'));
  console.log('padStart:', '7'.padStart(3, '0'), ' repeat:', '-'.repeat(10));
  console.log('includes:', 'javascript'.includes('script'), ' at(-1):', 'javascript'.at(-1));
}
