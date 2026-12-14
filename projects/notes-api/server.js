#!/usr/bin/env node
// Start the notes API.
//
//   node projects/notes-api/server.js                 # port 3000, data/notes.json
//   PORT=8080 DATA_FILE=/tmp/notes.json node projects/notes-api/server.js
//   DATA_FILE=memory node projects/notes-api/server.js  # nothing saved

import path from 'node:path';
import { createApp } from './app.js';
import { NoteStore } from './store.js';

const port = Number(process.env.PORT ?? 3000);
const dataFile =
  process.env.DATA_FILE === 'memory' ? null : (process.env.DATA_FILE ?? path.join(import.meta.dirname, 'data', 'notes.json'));

const store = await new NoteStore(dataFile).load();
const server = createApp(store, { log: (line) => console.log(line) });

server.listen(port, () => {
  console.log(`notes API on http://localhost:${port} (data: ${dataFile ?? 'in memory'})`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log(`\n${signal} received, closing`);
    server.close(() => process.exit(0));
  });
}
