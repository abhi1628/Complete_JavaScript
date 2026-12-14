// Common string methods
// Strings are immutable: every method returns a new string.
//
// Run: node 06_strings/02_string_methods.js

if (import.meta.main) {
  const s = '  JavaScript is fun  ';
  console.log(JSON.stringify(s.trim()), JSON.stringify(s.trimStart()));
  const t = s.trim();
  console.log('length:', t.length, ' upper:', t.toUpperCase(), ' lower:', t.toLowerCase());
  console.log('indexOf("is"):', t.indexOf('is'), ' startsWith("Java"):', t.startsWith('Java'));
  console.log('slice(0, 4):', t.slice(0, 4), ' slice(-3):', t.slice(-3));
  console.log('split:', t.split(' '));
  console.log('replace:', t.replace('fun', 'useful'), ' replaceAll:', 'a-b-c'.replaceAll('-', '+'));
  console.log('at(0), at(-1):', t.at(0), t.at(-1));
  console.log('localeCompare:', ['éclair', 'apple', 'Zebra'].sort((a, b) => a.localeCompare(b)));

  // Strings are UTF-16. Some characters (emoji, many CJK extensions) take two code units.
  const word = 'naïve 👍';
  console.log('length vs code points:', word.length, [...word].length);
  console.log('Intl.Segmenter graphemes:', [...new Intl.Segmenter().segment('🇮🇳!')].length);
}
