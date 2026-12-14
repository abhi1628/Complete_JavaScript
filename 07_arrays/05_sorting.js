// Sorting
// sort() converts to strings by default, so [10, 9, 1].sort() gives
// [1, 10, 9]. Always pass a comparator for numbers. sort() mutates;
// toSorted() returns a copy.
//
// Run: node 07_arrays/05_sorting.js

export const byKey = (key) => (a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0);

if (import.meta.main) {
  const nums = [10, 9, 1, 100, 25];
  console.log('default sort:', [...nums].sort());
  console.log('numeric sort:', nums.toSorted((a, b) => a - b));
  console.log('descending:  ', nums.toSorted((a, b) => b - a));

  const people = [
    { name: 'Zoya', age: 31 },
    { name: 'arun', age: 25 },
    { name: 'Bela', age: 31 },
  ];
  console.log('by age then name:', people.toSorted((a, b) => a.age - b.age || a.name.localeCompare(b.name)));
  console.log('byKey("name"):   ', people.toSorted(byKey('name')).map((p) => p.name), '(uppercase sorts first)');
  console.log('case-insensitive:', people.map((p) => p.name).toSorted(new Intl.Collator('en', { sensitivity: 'base' }).compare));
}
