// String palindromes (originals: palindrome1.js, palindrome2.js)
// palindrome1 was case-sensitive, palindrome2 lower-cased first. One function
// with an option covers both, and a second version ignores punctuation.
//
// Run: node 06_strings/01_palindrome.js "Never odd or even"

export function isPalindrome(text, { caseSensitive = false } = {}) {
  const s = caseSensitive ? text : text.toLowerCase();
  return s === [...s].reverse().join('');
}

// Two pointers, skipping anything that is not a letter or digit
export function isPhrasePalindrome(text) {
  const s = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  for (let i = 0, j = s.length - 1; i < j; i++, j--) {
    if (s[i] !== s[j]) return false;
  }
  return true;
}

if (import.meta.main) {
  const inputs = process.argv.length > 2 ? process.argv.slice(2) : ['Madam', 'level', 'Never odd or even'];
  for (const text of inputs) {
    console.log(JSON.stringify(text));
    console.log('  case-sensitive  :', isPalindrome(text, { caseSensitive: true }));
    console.log('  case-insensitive:', isPalindrome(text));
    console.log('  ignoring spaces :', isPhrasePalindrome(text));
  }
}
