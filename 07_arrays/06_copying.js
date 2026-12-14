// Shallow and deep copies (originals: shallow_copy.js, deep_copy.js)
// The original "shallow copy" was not a copy at all: `newArr = orgArr` makes
// a second name for the same array. The original "deep copy" copied element
// by element, which is a shallow copy; it only looked deep because strings
// are immutable. With nested objects the difference shows up.
//
// Run: node 07_arrays/06_copying.js

if (import.meta.main) {
  const original = ['pizza', 'burger', 'hotdog'];

  const alias = original; // same array, two names
  alias[0] = 'sandwich';
  console.log('alias changed original too:', original);

  const team = [{ name: 'Asha', skills: ['js'] }];

  const shallow = [...team]; // also: team.slice(), Array.from(team)
  shallow[0].skills.push('css');
  console.log('shallow copy shares nested objects:', team[0].skills);

  const deep = structuredClone(team);
  deep[0].skills.push('sql');
  console.log('structuredClone is independent:', team[0].skills, 'vs', deep[0].skills);

  // JSON round trip also deep-copies but drops undefined, functions, Dates become strings
  const withDate = { when: new Date(0), skip: undefined };
  console.log('JSON copy:', JSON.parse(JSON.stringify(withDate)), ' structuredClone:', structuredClone(withDate));
}
