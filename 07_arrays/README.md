# 07. Arrays

Some array methods change the array in place (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`) and others return a new array (`map`, `filter`, `slice`, `concat`, and the ES2023 copies `toSorted`, `toReversed`, `toSpliced`, `with`). Knowing which is which prevents a lot of bugs.

`sort()` without a comparator sorts as strings, so `[10, 9, 1]` becomes `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers.

The original copy examples were mislabelled: `newArr = orgArr` makes a second name for the same array, not a copy, and the element-by-element "deep copy" is a shallow copy. `07_arrays/06_copying.js` shows the difference with nested objects and uses `structuredClone` for real deep copies. The original push, unshift and concat files each declared `const num` twice and would not run at all.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_array_basics.js`](01_array_basics.js) | Array basics | `array_basics_01.js` |
| [`02_adding_elements.js`](02_adding_elements.js) | Adding elements: push, unshift, splice, concat | `array_push.js`, `array_unshift.js`, `array_splice.js`, `array_concat.js` |
| [`03_reverse_and_split.js`](03_reverse_and_split.js) | Reverse an array and split by index parity | `rev_arr.js`, `split_array.js` |
| [`04_map_filter_reduce.js`](04_map_filter_reduce.js) | map, filter, reduce and friends | `sum_array.js` |
| [`05_sorting.js`](05_sorting.js) | Sorting |  |
| [`06_copying.js`](06_copying.js) | Shallow and deep copies | `shallow_copy.js`, `deep_copy.js` |

## Run

```bash
node 07_arrays/01_array_basics.js
for f in 07_arrays/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `chunk(arr, size)` and `zip(a, b)` without loops, using `Array.from`.
2. Remove duplicates from an array of objects by `id`, keeping the last occurrence.
3. Rotate an array by k positions in place.
