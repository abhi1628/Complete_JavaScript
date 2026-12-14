// Type conversion
// Input from prompt(), the command line or a form is always a string.
// Convert it on purpose and check the result.
//
// Run: node 01_basics/04_type_conversion.js

export function toNumber(text) {
  const value = Number(text);
  if (text.trim() === '' || Number.isNaN(value)) {
    throw new TypeError(`not a number: ${JSON.stringify(text)}`);
  }
  return value;
}

if (import.meta.main) {
  console.log("Number('42')     =", Number('42'));
  console.log("Number('42px')   =", Number('42px'));
  console.log("parseInt('42px') =", parseInt('42px', 10));
  console.log("Number('')       =", Number(''), ' <- a common trap');
  console.log("'5' + 1 =", '5' + 1, "  '5' - 1 =", '5' - 1);
  console.log('String(12.5) =', String(12.5), '  (255).toString(16) =', (255).toString(16));
  console.log('Boolean(0), Boolean("0") =', Boolean(0), Boolean('0'));
  for (const input of ['3.5', 'abc', '']) {
    try {
      console.log(`toNumber(${JSON.stringify(input)}) =`, toNumber(input));
    } catch (err) {
      console.log(`toNumber(${JSON.stringify(input)}) threw:`, err.message);
    }
  }
}
