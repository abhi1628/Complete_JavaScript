// From callbacks to promises
// Node-style callbacks take (err, result). util.promisify turns such a
// function into one that returns a promise.
//
// Run: node 11_async/01_callbacks_to_promises.js

import { promisify } from 'node:util';

export function fetchUserCallback(id, callback) {
  setTimeout(() => {
    if (id <= 0) callback(new Error(`no user ${id}`));
    else callback(null, { id, name: `user${id}` });
  }, 10);
}

export function fetchUser(id) {
  return new Promise((resolve, reject) => {
    fetchUserCallback(id, (err, user) => (err ? reject(err) : resolve(user)));
  });
}

export const fetchUserPromisified = promisify(fetchUserCallback);

if (import.meta.main) {
  fetchUserCallback(1, (err, user) => {
    if (err) return console.log('callback error', err.message);
    console.log('callback:', user);

    fetchUser(2)
      .then((u) => {
        console.log('promise:', u);
        return fetchUserPromisified(-1);
      })
      .then(() => console.log('not reached'))
      .catch((e) => console.log('promise chain caught:', e.message))
      .finally(() => console.log('done'));
  });
}
