// Destructuring, spread and optional chaining
//
// Run: node 08_objects/02_destructuring.js

export function describeUser({ name, address: { city = 'unknown' } = {}, ...rest }) {
  return `${name} from ${city} (other fields: ${Object.keys(rest).join(', ') || 'none'})`;
}

if (import.meta.main) {
  const user = { name: 'Priya', age: 29, address: { city: 'Pune', pin: '411001' }, tags: ['admin'] };

  const { name, age: years, address: { city } } = user;
  console.log(name, years, city);

  const [firstTag = 'none', secondTag = 'none'] = user.tags;
  console.log('tags:', firstTag, secondTag);

  console.log(describeUser(user));
  console.log(describeUser({ name: 'Guest' }));

  console.log('optional chaining:', user.manager?.name ?? 'no manager');
  console.log('optional call:', user.notify?.('hi') ?? 'no notify method');
  console.log('optional index:', user.tags?.[0]);
}
