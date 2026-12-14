// map, filter, reduce and friends (original idea: sum_array.js)
//
// Run: node 07_arrays/04_map_filter_reduce.js

export const sum = (arr) => arr.reduce((total, n) => total + n, 0);

export const orders = [
  { id: 1, customer: 'Asha', item: 'laptop', amount: 72000, paid: true },
  { id: 2, customer: 'Ravi', item: 'mouse', amount: 900, paid: false },
  { id: 3, customer: 'Asha', item: 'monitor', amount: 15500, paid: true },
  { id: 4, customer: 'Meera', item: 'keyboard', amount: 2400, paid: true },
];

export function revenueByCustomer(list) {
  return list
    .filter((o) => o.paid)
    .reduce((acc, o) => ({ ...acc, [o.customer]: (acc[o.customer] ?? 0) + o.amount }), {});
}

if (import.meta.main) {
  console.log('sum([1, 2, 3, 4, 15, 10]) =', sum([1, 2, 3, 4, 15, 10]));
  console.log('items:', orders.map((o) => o.item));
  console.log('unpaid:', orders.filter((o) => !o.paid).map((o) => o.id));
  console.log('find > 10000:', orders.find((o) => o.amount > 10000).item);
  console.log('some unpaid:', orders.some((o) => !o.paid), ' every > 500:', orders.every((o) => o.amount > 500));
  console.log('revenue by customer:', revenueByCustomer(orders));
  console.log('flatMap:', [['a', 'b'], ['c']].flatMap((x) => x));
}
