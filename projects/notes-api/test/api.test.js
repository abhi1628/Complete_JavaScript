import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createApp } from '../app.js';
import { NoteStore } from '../store.js';
import { validateNote } from '../validate.js';

let server;
let base;
let dir;
let dataFile;

async function api(method, url, body, headers = {}) {
  const init = { method, headers: { ...headers } };
  if (body !== undefined) {
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
    init.headers['content-type'] ??= 'application/json';
  }
  const res = await fetch(base + url, init);
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
}

before(async () => {
  dir = await mkdtemp(path.join(tmpdir(), 'notes-api-'));
  dataFile = path.join(dir, 'notes.json');
  server = createApp(await new NoteStore(dataFile).load()).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((r) => server.close(r));
  await rm(dir, { recursive: true, force: true });
});

describe('notes API', () => {
  let id;

  it('reports health', async () => {
    assert.deepEqual(await api('GET', '/health'), { status: 200, body: { status: 'ok' } });
  });

  it('creates a note and normalises tags', async () => {
    const res = await api('POST', '/notes', { title: '  Shopping ', body: 'milk, eggs', tags: ['Home', 'home', 'todo'] });
    assert.equal(res.status, 201);
    assert.equal(res.body.title, 'Shopping');
    assert.deepEqual(res.body.tags, ['home', 'todo']);
    assert.match(res.body.id, /^[0-9a-f-]{36}$/);
    id = res.body.id;
  });

  it('persists to the JSON file', async () => {
    const saved = JSON.parse(await readFile(dataFile, 'utf8'));
    assert.equal(saved.length, 1);
    assert.equal(saved[0].id, id);
  });

  it('fetches, searches and filters', async () => {
    await api('POST', '/notes', { title: 'Read SICP', tags: ['books'] });
    assert.equal((await api('GET', `/notes/${id}`)).body.body, 'milk, eggs');
    assert.equal((await api('GET', '/notes')).body.total, 2);
    assert.deepEqual((await api('GET', '/notes?q=EGGS')).body.items.map((n) => n.title), ['Shopping']);
    assert.deepEqual((await api('GET', '/notes?tag=books')).body.items.map((n) => n.title), ['Read SICP']);
    const page = (await api('GET', '/notes?limit=1&offset=1')).body;
    assert.equal(page.items.length, 1);
    assert.equal(page.total, 2);
  });

  it('updates part of a note', async () => {
    const res = await api('PATCH', `/notes/${id}`, { body: 'milk, eggs, bread' });
    assert.equal(res.status, 200);
    assert.equal(res.body.title, 'Shopping');
    assert.equal(res.body.body, 'milk, eggs, bread');
    assert.ok(res.body.updatedAt >= res.body.createdAt);
  });

  it('validates input', async () => {
    const res = await api('POST', '/notes', { title: '', tags: 'oops', color: 'red' });
    assert.equal(res.status, 422);
    assert.deepEqual(res.body.details.sort(), [
      'tags must be an array of words (letters, digits, _ or -)',
      'title is required',
      "unknown field 'color'",
    ]);
  });

  it('returns clear errors', async () => {
    assert.equal((await api('POST', '/notes', '{not json')).status, 400);
    assert.equal((await api('POST', '/notes', 'title=x', { 'content-type': 'text/plain' })).status, 415);
    assert.equal((await api('GET', '/notes/does-not-exist')).status, 404);
    assert.equal((await api('PUT', '/notes')).status, 405);
    assert.equal((await api('GET', '/nowhere')).status, 404);
    assert.equal((await api('GET', '/notes?limit=500')).status, 400);
    assert.equal((await api('POST', '/notes', { title: 'x'.repeat(70_000) })).status, 413);
  });

  it('deletes a note', async () => {
    assert.equal((await api('DELETE', `/notes/${id}`)).status, 204);
    assert.equal((await api('DELETE', `/notes/${id}`)).status, 404);
    assert.equal((await api('GET', '/notes')).body.total, 1);
  });

  it('reloads saved notes in a new store', async () => {
    const reloaded = await new NoteStore(dataFile).load();
    assert.deepEqual(reloaded.list().items.map((n) => n.title), ['Read SICP']);
  });
});

describe('validateNote', () => {
  it('allows partial updates', () => assert.deepEqual(validateNote({ tags: ['a'] }, { partial: true }), []));
  it('rejects arrays', () => assert.deepEqual(validateNote([]), ['body must be a JSON object']));
});
