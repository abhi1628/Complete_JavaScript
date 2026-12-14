// EventEmitter
// Many Node APIs (streams, servers) are event emitters.
//
// Run: node 12_modules_and_node/04_events.js

import { EventEmitter, once } from 'node:events';

export class Oven extends EventEmitter {
  bake(item, ms = 20) {
    this.emit('start', item);
    setTimeout(() => this.emit('done', item), ms);
  }
}

if (import.meta.main) {
  const oven = new Oven();
  oven.on('start', (item) => console.log('baking', item));
  oven.once('done', (item) => console.log('first item ready:', item));
  oven.bake('bread');

  const [item] = await once(oven, 'done'); // await a single event
  console.log('awaited event:', item);
  console.log('listeners left for done:', oven.listenerCount('done'));
}
