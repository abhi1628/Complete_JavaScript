// Word tools: vowels, anagrams, title case, word frequency
//
// Run: node 06_strings/03_word_tools.js "the quick brown fox jumps over the lazy dog"

export const countVowels = (s) => (s.match(/[aeiou]/gi) ?? []).length;

export function isAnagram(a, b) {
  const norm = (s) => [...s.toLowerCase().replace(/\s/g, '')].sort().join('');
  return norm(a) === norm(b);
}

export function titleCase(s) {
  return s.toLowerCase().replace(/\b\p{L}/gu, (ch) => ch.toUpperCase());
}

export function wordFrequency(text) {
  const counts = new Map();
  for (const word of text.toLowerCase().match(/[\p{L}']+/gu) ?? []) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function isPangram(text) {
  return new Set(text.toLowerCase().match(/[a-z]/g)).size === 26;
}

if (import.meta.main) {
  const text = process.argv[2] ?? 'the quick brown fox jumps over the lazy dog';
  console.log('text:', text);
  console.log('vowels:', countVowels(text));
  console.log('title case:', titleCase(text));
  console.log('pangram:', isPangram(text));
  console.log('top words:', wordFrequency(text).slice(0, 3));
  console.log('listen / silent anagram:', isAnagram('listen', 'silent'));
}
