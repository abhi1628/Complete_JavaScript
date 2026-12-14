// Adding elements: push, unshift, splice, concat
// (originals: array_push.js, array_unshift.js, array_splice.js, array_concat.js)
// Each original declared `const num` twice in one file, which is a
// SyntaxError, so none of them ran. Separate names fix it.
//
// Run: node 07_arrays/02_adding_elements.js

if (import.meta.main) {
  const show = (arr) => `[${arr.join(', ')}]`;

  // push adds at the end and returns the new length
  const pushed = [3, 4, 5, 6];
  pushed.push(7);
  const newLength = pushed.push(8, 9, 10);
  console.log('push:', show(pushed), ' returned length:', newLength);

  // unshift adds at the start and also returns the new length
  const unshifted = [3, 4, 5, 6];
  unshifted.unshift(2);
  console.log('unshift(2):', show(unshifted));
  console.log('unshift(0, 1) returned length', unshifted.unshift(0, 1), '->', show(unshifted));

  // splice(start, deleteCount, ...items) inserts anywhere and returns removed items
  const spliced = [4, 5, 6, 7];
  spliced.splice(0, 0, 1);
  const removed = spliced.splice(1, 0, 2, 3);
  console.log('splice:', show(spliced), ' removed:', show(removed));

  // concat returns a new array and leaves the inputs alone
  const evens = [0, 2, 4, 6, 8];
  const odds = [1, 3, 5, 7, 9];
  console.log('concat:', show([].concat(evens, odds)), ' with a value:', show(evens.concat(10)));
  console.log('spread does the same:', show([...evens, ...odds]));
  console.log('toSpliced keeps the original:', show(evens.toSpliced(1, 0, 1)), show(evens));
}
