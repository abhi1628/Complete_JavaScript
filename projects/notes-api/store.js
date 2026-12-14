// Note storage: an in-memory Map, optionally saved to a JSON file.
// Writes go to a temporary file first and are then renamed, so a crash
// mid-write never leaves a half-written database.

import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

export class NoteStore {
  #notes = new Map();
  #file;
  #saving = Promise.resolve();

  constructor(file = null) {
    this.#file = file;
  }

  async load() {
    if (!this.#file) return this;
    try {
      const data = JSON.parse(await readFile(this.#file, 'utf8'));
      for (const note of data) this.#notes.set(note.id, note);
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }
    return this;
  }

  #persist() {
    if (!this.#file) return Promise.resolve();
    // Chain saves so two requests never write the file at the same time
    this.#saving = this.#saving.then(async () => {
      await mkdir(path.dirname(this.#file), { recursive: true });
      const tmp = `${this.#file}.${process.pid}.tmp`;
      await writeFile(tmp, JSON.stringify([...this.#notes.values()], null, 2));
      await rename(tmp, this.#file);
    });
    return this.#saving;
  }

  list({ q, tag, limit = 20, offset = 0 } = {}) {
    let notes = [...this.#notes.values()];
    if (q) {
      const needle = q.toLowerCase();
      notes = notes.filter((n) => n.title.toLowerCase().includes(needle) || n.body.toLowerCase().includes(needle));
    }
    if (tag) notes = notes.filter((n) => n.tags.includes(tag));
    notes.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
    return { total: notes.length, items: notes.slice(offset, offset + limit) };
  }

  get(id) {
    return this.#notes.get(id) ?? null;
  }

  async create({ title, body = '', tags = [] }) {
    const now = new Date().toISOString();
    const note = { id: randomUUID(), title, body, tags, createdAt: now, updatedAt: now };
    this.#notes.set(note.id, note);
    await this.#persist();
    return note;
  }

  async update(id, changes) {
    const note = this.#notes.get(id);
    if (!note) return null;
    const updated = { ...note, ...changes, id, createdAt: note.createdAt, updatedAt: new Date().toISOString() };
    this.#notes.set(id, updated);
    await this.#persist();
    return updated;
  }

  async remove(id) {
    const existed = this.#notes.delete(id);
    if (existed) await this.#persist();
    return existed;
  }
}
