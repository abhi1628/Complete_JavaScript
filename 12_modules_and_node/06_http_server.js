// A minimal HTTP server with node:http, and a request with fetch
// The server listens on a free port, answers one request and shuts down.
// See projects/notes-api for a complete REST API.
//
// Run: node 12_modules_and_node/06_http_server.js

import http from 'node:http';

export function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/hello') {
      const name = url.searchParams.get('name') ?? 'world';
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ message: `hello, ${name}` }));
    } else {
      res.writeHead(404).end();
    }
  });
}

if (import.meta.main) {
  const server = createServer().listen(0); // 0 picks a free port
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  const res = await fetch(`http://localhost:${port}/hello?name=Node`);
  console.log(res.status, await res.json());
  const missing = await fetch(`http://localhost:${port}/nope`);
  console.log('unknown path:', missing.status);

  server.close();
}
