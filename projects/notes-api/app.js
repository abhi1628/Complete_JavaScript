// HTTP layer: a tiny router on top of node:http. No framework.
//
//   GET    /health
//   GET    /notes?q=&tag=&limit=&offset=
//   POST   /notes                 {title, body?, tags?}
//   GET    /notes/:id
//   PATCH  /notes/:id             any of {title, body, tags}
//   DELETE /notes/:id

import http from 'node:http';
import { validateNote, cleanNote } from './validate.js';

const MAX_BODY_BYTES = 64 * 1024;

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function readJson(req) {
  if (!/^application\/json\b/.test(req.headers['content-type'] ?? '')) {
    throw new HttpError(415, 'content-type must be application/json');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'request body too large');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'invalid JSON');
  }
}

function send(res, status, payload) {
  const body = payload === undefined ? '' : JSON.stringify(payload);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'access-control-allow-headers': 'content-type',
  });
  res.end(body);
}

function intParam(params, name, fallback, max) {
  const raw = params.get(name);
  if (raw === null) return fallback;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n > max) throw new HttpError(400, `${name} must be an integer from 0 to ${max}`);
  return n;
}

export function createRoutes(store) {
  const routes = [
    ['GET', /^\/health$/, () => [200, { status: 'ok' }]],
    [
      'GET',
      /^\/notes$/,
      (req, url) => {
        const p = url.searchParams;
        const limit = intParam(p, 'limit', 20, 100);
        const offset = intParam(p, 'offset', 0, 1e9);
        return [200, { ...store.list({ q: p.get('q'), tag: p.get('tag'), limit, offset }), limit, offset }];
      },
    ],
    [
      'POST',
      /^\/notes$/,
      async (req) => {
        const input = await readJson(req);
        const errors = validateNote(input);
        if (errors.length) throw new HttpError(422, 'validation failed', errors);
        return [201, await store.create(cleanNote(input))];
      },
    ],
    [
      'GET',
      /^\/notes\/(?<id>[\w-]+)$/,
      (req, url, { id }) => {
        const note = store.get(id);
        if (!note) throw new HttpError(404, 'note not found');
        return [200, note];
      },
    ],
    [
      'PATCH',
      /^\/notes\/(?<id>[\w-]+)$/,
      async (req, url, { id }) => {
        if (!store.get(id)) throw new HttpError(404, 'note not found');
        const input = await readJson(req);
        const errors = validateNote(input, { partial: true });
        if (errors.length) throw new HttpError(422, 'validation failed', errors);
        return [200, await store.update(id, cleanNote(input))];
      },
    ],
    [
      'DELETE',
      /^\/notes\/(?<id>[\w-]+)$/,
      async (req, url, { id }) => {
        if (!(await store.remove(id))) throw new HttpError(404, 'note not found');
        return [204];
      },
    ],
  ];
  return routes;
}

export function createApp(store, { log = () => {} } = {}) {
  const routes = createRoutes(store);
  return http.createServer(async (req, res) => {
    const started = performance.now();
    const url = new URL(req.url, 'http://localhost');
    try {
      if (req.method === 'OPTIONS') return send(res, 204);
      const matches = routes.filter(([, pattern]) => pattern.test(url.pathname));
      if (!matches.length) throw new HttpError(404, 'not found');
      const route = matches.find(([method]) => method === req.method);
      if (!route) throw new HttpError(405, `method ${req.method} not allowed`);
      const params = url.pathname.match(route[1]).groups ?? {};
      const [status, payload] = await route[2](req, url, params);
      send(res, status, payload);
    } catch (err) {
      if (err instanceof HttpError) send(res, err.status, { error: err.message, details: err.details });
      else {
        console.error(err);
        send(res, 500, { error: 'internal server error' });
      }
    } finally {
      log(`${req.method} ${url.pathname} ${res.statusCode} ${(performance.now() - started).toFixed(1)}ms`);
    }
  });
}
