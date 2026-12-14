# Changes

## 2.0.0 (December 2026)

The repository was restructured from 35 flat browser scripts into numbered topic folders, rewritten as ES modules that run on Node.js, with tests, linting, CI and five new projects.

### Where the original files went

| Original file | New location |
| --- | --- |
| `add_func.js` | `01_basics/05_add_numbers.js` |
| `swap.js` | `01_basics/06_swap.js` |
| `even_odd.js` | `02_control_flow/01_even_odd.js` |
| `pos_neg.js` | `02_control_flow/02_sign_of_number.js` |
| `find_greater.js` | `02_control_flow/03_largest_of_three.js` |
| `leap_year.js` | `02_control_flow/04_leap_year.js` |
| `print_table.js` | `03_loops/02_multiplication_table.js` |
| `do_while.js`, `sum_of_pos.js` | `03_loops/03_sum_until_negative.js` |
| `for_in.js` | `03_loops/04_for_in_vs_for_of.js` |
| `Armstrong_3_digit.js`, `Armstrong_n_digit.js` | `05_number_programs/01_armstrong.js` |
| `check_prime.js` | `05_number_programs/02_prime.js` |
| `factors.js` | `05_number_programs/03_factors.js` |
| `fibonacci.js` | `05_number_programs/04_fibonacci.js` |
| `factorial.js` | `05_number_programs/05_factorial.js` |
| `lcm.js` | `05_number_programs/06_gcd_lcm.js` |
| `reverse_digits.js`, `sum_of_digits.js`, `sod_single.js` | `05_number_programs/07_digits.js` |
| `palindrome1.js`, `palindrome2.js` | `06_strings/01_palindrome.js` |
| `array_basics_01.js` | `07_arrays/01_array_basics.js` |
| `array_push.js`, `array_unshift.js`, `array_splice.js`, `array_concat.js` | `07_arrays/02_adding_elements.js` |
| `rev_arr.js`, `split_array.js` | `07_arrays/03_reverse_and_split.js` |
| `sum_array.js` | `07_arrays/04_map_filter_reduce.js` |
| `shallow_copy.js`, `deep_copy.js` | `07_arrays/06_copying.js` |
| `basic_dict.js` | `08_objects/01_object_basics.js` |
| `index.html` | `15_browser_dom/index.html` (now a page of browser lessons) |
| `script.js` | removed: it held commented-out copies of all the other programs |

`15_browser_dom/05_number_programs.html` runs the number programs from a web form, which replaces the old `prompt()` workflow in the browser.

### Bugs fixed in the original programs

- `check_prime.js`: trial division started at 3, so 4, 6, 8 and every other even number above 2 were reported as prime. Also slow: it tested every number up to n instead of odd numbers up to the square root.
- `array_push.js`, `array_unshift.js`, `array_concat.js`: each declared `const num` (or `const evennums`) twice, a `SyntaxError`, so none of them ran.
- `sum_of_digits.js`: printed `temp`, which was set to 0 and never updated, so the output read "the number0".
- `sod_single.js`: returned 9 for an input of 0.
- `pos_neg.js`: reported 0 as negative.
- `find_greater.js`: used strict `>`, so for 5, 5, 1 it printed 1 as the greatest.
- `lcm.js`: counted up one at a time from the larger number, which takes about 10^12 steps for two six-digit primes. Now uses the GCD.
- `factorial.js`: wrong digits from 18! on because `Number` loses precision. Now uses `BigInt`.
- `factors.js`: looped against the raw `prompt()` string and only worked through implicit string-to-number conversion.
- `shallow_copy.js` and `deep_copy.js` were mislabelled: the first did not copy at all (it made a second reference) and the second was a shallow copy. The new lesson shows aliasing, shallow copy and `structuredClone` side by side with nested data.
- `array_basics_01.js`, `deep_copy.js`, `shallow_copy.js`, `palindrome*.js`: assigned to undeclared variables, which creates globals in sloppy mode and throws in modules.
- Every program used `prompt()`, which does not exist in Node. Input now comes from command line arguments with defaults.

### Added

- Lessons for functions, closures, objects, Map and Set, classes, error handling, async JavaScript, Node modules, iterators and generators, ES2020 to ES2026 features, the browser DOM, data structures and algorithms, and testing.
- Projects: expression calculator, notes REST API, Markdown converter, task queue, expense tracker.
- `npm test` (Node's built-in test runner, 221 tests), ESLint config, GitHub Actions CI on Node 22, 24 and 26 plus Windows.
