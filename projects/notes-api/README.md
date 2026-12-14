# Notes API

A JSON REST API built on `node:http` with no framework, to show what Express and similar libraries do for you: routing, body parsing, validation, error responses, CORS and persistence.

```bash
node projects/notes-api/server.js
# notes API on http://localhost:3000 (data: projects/notes-api/data/notes.json)
```

| Variable | Default | |
| --- | --- | --- |
| `PORT` | `3000` | |
| `DATA_FILE` | `projects/notes-api/data/notes.json` | `memory` keeps notes in memory only |

## Endpoints

| Method and path | Body | Response |
| --- | --- | --- |
| `GET /health` | | `200 {status: "ok"}` |
| `GET /notes?q=&tag=&limit=&offset=` | | `200 {total, items, limit, offset}`, newest first |
| `POST /notes` | `{title, body?, tags?}` | `201` with the note |
| `GET /notes/:id` | | `200` or `404` |
| `PATCH /notes/:id` | any of `title`, `body`, `tags` | `200` with the updated note |
| `DELETE /notes/:id` | | `204` or `404` |

Errors are JSON: `{"error": "validation failed", "details": ["title is required"]}`, with status 400 (bad JSON or query), 404, 405, 413 (body over 64 KB), 415 (not JSON) or 422 (validation).

```bash
curl -s -X POST localhost:3000/notes -H 'content-type: application/json' \
  -d '{"title": "Read SICP", "tags": ["books"]}'
curl -s 'localhost:3000/notes?tag=books'
curl -s -X PATCH localhost:3000/notes/<id> -H 'content-type: application/json' -d '{"body": "chapter 1"}'
```

## How it is built

- `app.js`: a route table of `[method, regex, handler]`; named groups in the regex become route parameters. Handlers return `[status, payload]` or throw `HttpError`, and one place turns that into a response.
- `validate.js`: checks each field and returns every problem at once, so clients can show all of them.
- `store.js`: notes live in a `Map`; each change is written to a temp file and renamed over the real one, so a crash never leaves a half-written file. Saves are chained on a promise, so two requests never write at the same time.
- `test/api.test.js`: starts the server on a random free port and exercises it with `fetch`.

## Ideas for extending it

- Add API keys with an `authorization` header check.
- Add `If-Match` / ETag support so two clients cannot overwrite each other's edits.
- Swap the JSON file for SQLite using the built-in `node:sqlite` module.
