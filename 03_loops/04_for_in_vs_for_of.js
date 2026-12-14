// for...in versus for...of (original: for_in.js)
// for...in walks property keys (strings) and includes inherited enumerable
// ones. Use it for objects. for...of walks values of any iterable: arrays,
// strings, Maps, Sets. Use it for arrays.
//
// Run: node 03_loops/04_for_in_vs_for_of.js

if (import.meta.main) {
  const menu = ['pizza', 'burger', 'coke', 'beer'];

  for (const key in menu) console.log('for...in key', JSON.stringify(key), '->', menu[key]);
  for (const item of menu) console.log('for...of value', item);
  for (const [index, item] of menu.entries()) console.log(`entries() ${index}: ${item}`);

  const prices = { pizza: 9, burger: 7 };
  for (const dish in prices) console.log(`${dish} costs ${prices[dish]}`);
  for (const [dish, price] of Object.entries(prices)) console.log(`Object.entries: ${dish}=${price}`);

  for (const ch of 'hey') console.log('char', ch);
}
