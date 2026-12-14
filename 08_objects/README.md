# 08. Objects, Map and Set

Plain objects are JavaScript's dictionaries. Use them for records with known keys. Use `Map` when keys are dynamic, are not strings, or when you need the size and insertion order. Use `Set` for unique values; since ES2025 Sets have `union`, `intersection`, `difference` and friends.

Destructuring pulls values out of objects and arrays, spread (`...`) copies and merges them, and optional chaining (`?.`) with `??` handles missing data without nested `if`s.

`Object.freeze` is shallow, and `JSON.stringify` silently drops `undefined` and functions and turns Dates into strings.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_object_basics.js`](01_object_basics.js) | Object basics | `basic_dict.js` |
| [`02_destructuring.js`](02_destructuring.js) | Destructuring, spread and optional chaining |  |
| [`03_map_and_set.js`](03_map_and_set.js) | Map, Set, WeakMap |  |
| [`04_json.js`](04_json.js) | JSON |  |
| [`05_immutability_and_getters.js`](05_immutability_and_getters.js) | Getters, setters, freeze and property descriptors |  |

## Run

```bash
node 08_objects/01_object_basics.js
for f in 08_objects/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `pick(obj, keys)` and `omit(obj, keys)`.
2. Count word frequencies with a Map and print the top 5.
3. Write a `deepFreeze(obj)` that freezes nested objects too.
