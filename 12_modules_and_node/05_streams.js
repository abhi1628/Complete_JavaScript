// Streams and pipeline
// Streams process data in chunks, so a 5 GB file does not need 5 GB of RAM.
//
// Run: node 12_modules_and_node/05_streams.js

import { Readable, Transform, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

export function upperCase() {
  return new Transform({
    transform(chunk, _encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

export async function collect(source, ...transforms) {
  const parts = [];
  const sink = new Writable({
    write(chunk, _encoding, callback) {
      parts.push(chunk.toString());
      callback();
    },
  });
  await pipeline(Readable.from(source), ...transforms, sink);
  return parts.join('');
}

if (import.meta.main) {
  const out = await collect(['streams ', 'move ', 'data ', 'in chunks'], upperCase());
  console.log(out);

  // Readable streams are async iterable
  let total = 0;
  for await (const n of Readable.from([1, 2, 3, 4])) total += n;
  console.log('sum via for await:', total);
}
