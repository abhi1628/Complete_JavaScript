# 06. Strings

Strings are immutable: every method returns a new string. Template literals (backticks) give you interpolation with `${}` and multi-line text.

JavaScript strings are UTF-16, so `length` counts code units, not characters. An emoji can have length 2. Spread a string (`[...s]`) to get code points, or use `Intl.Segmenter` for what a reader sees as one character.

Regular expressions are worth learning early: named groups (`(?<year>\d{4})`), `matchAll` for global matches, and the `u` flag with `\p{L}` for letters in any language.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_palindrome.js`](01_palindrome.js) | String palindromes | `palindrome1.js`, `palindrome2.js` |
| [`02_string_methods.js`](02_string_methods.js) | Common string methods |  |
| [`03_word_tools.js`](03_word_tools.js) | Word tools: vowels, anagrams, title case, word frequency |  |
| [`04_regex.js`](04_regex.js) | Regular expressions |  |
| [`05_caesar_cipher.js`](05_caesar_cipher.js) | Caesar cipher and run-length encoding |  |

## Run

```bash
node 06_strings/01_palindrome.js
for f in 06_strings/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `countWords(text)` that handles multiple spaces, tabs and newlines.
2. Check whether a string has balanced quotes and brackets.
3. Write a Vigenere cipher using `caesar()` as a building block.
