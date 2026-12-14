// Array basics (original: array_basics_01.js)
// The original assigned to undeclared variables (arr, orgArr, newArr), which
// creates globals and throws in strict mode and in modules. Declared here.
//
// Run: node 07_arrays/01_array_basics.js

if (import.meta.main) {
  const menu = ['pizza', 'burger', 'coke'];
  console.log('elements:', menu, ' length:', menu.length);
  menu.forEach((item, i) => console.log(`index ${i} has value ${item}`));

  menu[0] = 'hotdog'; // change the first element
  menu.push('icecream', 'sandwich', 'fries'); // add to the end
  console.log('after push:', menu);

  // Three ways to replace a value
  menu[menu.indexOf('icecream')] = 'nachos'; // 1. indexOf, then assign
  const i = menu.findIndex((x) => x === 'sandwich'); // 2. findIndex
  if (i !== -1) menu[i] = 'wrap';
  menu.splice(menu.indexOf('coke'), 1, 'lemonade'); // 3. splice(start, deleteCount, ...items)
  console.log('after replacing:', menu);

  const updated = menu.with(0, 'pizza'); // 4. with() returns a copy (ES2023)
  console.log('with() copy:', updated, ' original first item:', menu[0]);

  console.log('includes("wrap"):', menu.includes('wrap'), ' at(-1):', menu.at(-1));
  console.log('Array.from({length: 5}, (_, i) => i * i):', Array.from({ length: 5 }, (_, i) => i * i));
}
