// Sorting algorithms
// Bubble and insertion sort are O(n^2); merge and quick sort are
// O(n log n). Built-in sort is a stable TimSort in V8.
//
// Run: node 16_data_structures_algorithms/04_sorting_algorithms.js

export function bubbleSort(input) {
  const a = [...input];
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return a;
}

export function insertionSort(input) {
  const a = [...input];
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > x) a[j + 1] = a[j--];
    a[j + 1] = x;
  }
  return a;
}

export function mergeSort(a) {
  if (a.length <= 1) return a;
  const mid = a.length >> 1;
  const left = mergeSort(a.slice(0, mid));
  const right = mergeSort(a.slice(mid));
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  return out.concat(left.slice(i), right.slice(j));
}

export function quickSort(a) {
  if (a.length <= 1) return a;
  const pivot = a[a.length >> 1];
  return [...quickSort(a.filter((x) => x < pivot)), ...a.filter((x) => x === pivot), ...quickSort(a.filter((x) => x > pivot))];
}

if (import.meta.main) {
  const data = Array.from({ length: 3000 }, (_, i) => (i * 7919) % 3001);
  const expected = data.toSorted((x, y) => x - y);
  for (const fn of [bubbleSort, insertionSort, mergeSort, quickSort]) {
    const start = performance.now();
    const ok = fn(data).every((v, i) => v === expected[i]);
    console.log(`${fn.name.padEnd(13)} correct: ${ok}  ${(performance.now() - start).toFixed(1)} ms`);
  }
}
