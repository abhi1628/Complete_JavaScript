// Reverse an array and split by index parity
// (originals: rev_arr.js, split_array.js)
//
// Run: node 07_arrays/03_reverse_and_split.js

export function reverseCopy(arr) {
  const out = [];
  for (let i = arr.length - 1; i >= 0; i--) out.push(arr[i]);
  return out;
}

export function splitByIndexParity(arr) {
  const even = [];
  const odd = [];
  arr.forEach((value, i) => (i % 2 === 0 ? even : odd).push(value));
  return { even, odd };
}

if (import.meta.main) {
  const menu = ['pizza', 'burger', 'coke', 'beer'];
  console.log('manual reverse:', reverseCopy(menu));
  console.log('toReversed():  ', menu.toReversed(), ' original unchanged:', menu);
  console.log('split by index:', splitByIndexParity(menu));
}
