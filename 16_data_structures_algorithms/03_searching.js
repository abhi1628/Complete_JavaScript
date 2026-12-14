// Linear and binary search
// Binary search needs sorted input and halves the range each step: about
// 20 comparisons for a million items instead of up to a million.
//
// Run: node 16_data_structures_algorithms/03_searching.js

export function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
  return -1;
}

export function binarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// First index where arr[i] >= target (insertion point)
export function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

if (import.meta.main) {
  const sorted = Array.from({ length: 1_000_000 }, (_, i) => i * 2);
  for (const target of [777_776, 777_777]) {
    console.log(`binarySearch(${target}) =`, binarySearch(sorted, target), ' lowerBound =', lowerBound(sorted, target));
  }
  console.log('linearSearch([5, 3, 9], 9) =', linearSearch([5, 3, 9], 9));
}
