// Request body validation. Returns a list of problems; empty means valid.

const LIMITS = { title: 200, body: 10_000, tags: 10, tag: 30 };

export function validateNote(input, { partial = false } = {}) {
  const errors = [];
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    return ['body must be a JSON object'];
  }
  const allowed = new Set(['title', 'body', 'tags']);
  for (const key of Object.keys(input)) if (!allowed.has(key)) errors.push(`unknown field '${key}'`);

  if (!partial || 'title' in input) {
    if (typeof input.title !== 'string' || !input.title.trim()) errors.push('title is required');
    else if (input.title.length > LIMITS.title) errors.push(`title is longer than ${LIMITS.title} characters`);
  }
  if ('body' in input && typeof input.body !== 'string') errors.push('body must be a string');
  else if (input.body?.length > LIMITS.body) errors.push(`body is longer than ${LIMITS.body} characters`);

  if ('tags' in input) {
    if (!Array.isArray(input.tags) || !input.tags.every((t) => typeof t === 'string' && /^[\w-]+$/.test(t))) {
      errors.push('tags must be an array of words (letters, digits, _ or -)');
    } else if (input.tags.length > LIMITS.tags) errors.push(`at most ${LIMITS.tags} tags`);
    else if (input.tags.some((t) => t.length > LIMITS.tag)) errors.push(`tags are at most ${LIMITS.tag} characters`);
  }
  return errors;
}

export function cleanNote(input) {
  const out = {};
  if ('title' in input) out.title = input.title.trim();
  if ('body' in input) out.body = input.body;
  if ('tags' in input) out.tags = [...new Set(input.tags.map((t) => t.toLowerCase()))];
  return out;
}
