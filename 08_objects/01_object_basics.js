// Object basics (original: basic_dict.js)
// JavaScript has no separate dictionary type: plain objects and Map fill
// that role. An object literal is shorter than new Object().
//
// Run: node 08_objects/01_object_basics.js

if (import.meta.main) {
  const bio = { firstName: 'Tony', lastName: 'Stark' };
  bio.favLang = 'JavaScript'; // dot notation
  bio['home city'] = 'Malibu'; // brackets for keys that are not identifiers
  console.log(bio);

  const key = 'firstName';
  console.log('computed access:', bio[key]);
  console.log('has favLang:', Object.hasOwn(bio, 'favLang'), ' "age" in bio:', 'age' in bio);

  delete bio['home city'];
  console.log('keys:', Object.keys(bio));
  console.log('values:', Object.values(bio));
  console.log('entries:', Object.entries(bio));

  // Shorthand properties and methods
  const x = 3;
  const y = 4;
  const point = {
    x,
    y,
    length() {
      return Math.hypot(this.x, this.y);
    },
  };
  console.log('point.length():', point.length());

  // Merge and copy
  const defaults = { theme: 'light', fontSize: 14 };
  const prefs = { ...defaults, theme: 'dark' };
  console.log('spread merge:', prefs, ' Object.assign:', Object.assign({}, defaults, { fontSize: 16 }));

  // Build an object from entries
  const prices = Object.fromEntries([['tea', 20], ['coffee', 35]]);
  console.log('fromEntries:', prices);
}
