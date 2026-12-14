// A small Markdown to HTML converter.
//
// Block level: ATX headings (#), paragraphs, fenced code blocks (```lang),
// block quotes (>), unordered (- * +) and ordered (1.) lists with nesting by
// indentation, horizontal rules (---), and GitHub-style tables.
// Inline: `code`, **bold**, *italic* / _italic_, ~~strike~~, [links](url),
// ![images](src), autolinks <https://...>, and backslash escapes.
//
// Every piece of text is HTML-escaped and link targets are checked, so
// <script> in the input stays text and javascript: URLs are dropped.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

export function safeUrl(url) {
  const trimmed = url.trim();
  if (/^(https?:|mailto:|#|\/|\.{0,2}\/)/i.test(trimmed) || !/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#'; // javascript:, data:, vbscript: and friends
}

export function slug(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function inline(text) {
  const stash = [];
  const keep = (html) => `\uE000${stash.push(html) - 1}\uE000`;

  let s = text
    // escapes and code spans first, so their contents are not formatted
    .replace(/\\([\\`*_{}[\]()#+\-.!~>|])/g, (_, ch) => keep(escapeHtml(ch)))
    .replace(/(`+)(.+?)\1/g, (_, __, code) => keep(`<code>${escapeHtml(code.trim())}</code>`))
    .replace(/<(https?:\/\/[^\s>]+)>/g, (_, url) => keep(`<a href="${safeUrl(url)}">${escapeHtml(url)}</a>`))
    .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, title) =>
      keep(`<img src="${safeUrl(src)}" alt="${escapeHtml(alt)}"${title ? ` title="${escapeHtml(title)}"` : ''}>`),
    );

  // links: the label is formatted recursively
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label, href, title) =>
    keep(`<a href="${safeUrl(href)}"${title ? ` title="${escapeHtml(title)}"` : ''}>${inline(label)}</a>`),
  );

  s = escapeHtml(s)
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a, b) => `<strong>${a ?? b}</strong>`)
    .replace(/\*(.+?)\*|(?<![\w])_(.+?)_(?![\w])/g, (_, a, b) => `<em>${a ?? b}</em>`)
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/ {2,}$/gm, '<br>');

  return s.replace(/\uE000(\d+)\uE000/g, (_, i) => stash[Number(i)]);
}

const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

function renderList(lines, start) {
  const baseIndent = LIST_ITEM.exec(lines[start])[1].length;
  const ordered = /\d/.test(LIST_ITEM.exec(lines[start])[2]);
  const items = [];
  let i = start;
  while (i < lines.length) {
    const m = LIST_ITEM.exec(lines[i]);
    if (m && m[1].length === baseIndent && /\d/.test(m[2]) === ordered) {
      items.push({ text: m[3], children: [] });
      i++;
    } else if (lines[i].trim() && (m ? m[1].length > baseIndent : /^\s+/.test(lines[i])) && items.length) {
      if (m) {
        const [html, next] = renderList(lines, i);
        items.at(-1).children.push(html);
        i = next;
      } else {
        items.at(-1).text += ' ' + lines[i].trim();
        i++;
      }
    } else break;
  }
  const tag = ordered ? 'ol' : 'ul';
  const firstNumber = ordered ? parseInt(LIST_ITEM.exec(lines[start])[2], 10) : 1;
  const startAttr = ordered && firstNumber !== 1 ? ` start="${firstNumber}"` : '';
  const body = items
    .map(({ text, children }) => {
      const task = /^\[( |x)\]\s+(.*)$/i.exec(text);
      const content = task
        ? `<input type="checkbox" disabled${task[1].toLowerCase() === 'x' ? ' checked' : ''}> ${inline(task[2])}`
        : inline(text);
      return `<li>${content}${children.join('')}</li>`;
    })
    .join('\n');
  return [`<${tag}${startAttr}>\n${body}\n</${tag}>`, i];
}

const splitRow = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim());

// A table needs a header row with pipes and a delimiter row with the same number of cells
function isTableStart(lines, i) {
  const delimiter = lines[i + 1] ?? '';
  if (!lines[i].includes('|') || !/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(delimiter)) return false;
  return splitRow(lines[i]).length === splitRow(delimiter).length;
}

function renderTable(lines, start) {
  const header = splitRow(lines[start]);
  const aligns = splitRow(lines[start + 1]).map((c) =>
    c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : null,
  );
  const cell = (tag, text, j) => `<${tag}${aligns[j] ? ` style="text-align: ${aligns[j]}"` : ''}>${inline(text)}</${tag}>`;
  let i = start + 2;
  const rows = [];
  while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
    const cells = splitRow(lines[i]);
    rows.push(`<tr>${header.map((_, j) => cell('td', cells[j] ?? '', j)).join('')}</tr>`);
    i++;
  }
  const head = `<thead>\n<tr>${header.map((h, j) => cell('th', h, j)).join('')}</tr>\n</thead>`;
  return [`<table>\n${head}\n<tbody>\n${rows.join('\n')}\n</tbody>\n</table>`, i];
}

export function toHtml(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    let m;
    if (!line.trim()) {
      i++;
    } else if ((m = /^(`{3,}|~{3,})\s*([\w+-]*)\s*$/.exec(line))) {
      const fence = m[1];
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(fence)) code.push(lines[i++]);
      i++; // closing fence (or end of input)
      const cls = m[2] ? ` class="language-${m[2]}"` : '';
      out.push(`<pre><code${cls}>${escapeHtml(code.join('\n'))}</code></pre>`);
    } else if ((m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line))) {
      const level = m[1].length;
      const html = inline(m[2]);
      out.push(`<h${level} id="${slug(html)}">${html}</h${level}>`);
      i++;
    } else if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) {
      out.push('<hr>');
      i++;
    } else if (line.startsWith('>')) {
      const quoted = [];
      while (i < lines.length && lines[i].startsWith('>')) quoted.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>\n${toHtml(quoted.join('\n'))}\n</blockquote>`);
    } else if (LIST_ITEM.test(line)) {
      const [html, next] = renderList(lines, i);
      out.push(html);
      i = next;
    } else if (isTableStart(lines, i)) {
      const [html, next] = renderTable(lines, i);
      out.push(html);
      i = next;
    } else {
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,6}\s|>|`{3}|~{3})/.test(lines[i]) &&
        !LIST_ITEM.test(lines[i])
      ) {
        para.push(lines[i++]);
      }
      out.push(`<p>${inline(para.join('\n'))}</p>`);
    }
  }
  return out.join('\n');
}

export function toDocument(markdown, { title } = {}) {
  const body = toHtml(markdown);
  const docTitle = title ?? /<h1[^>]*>(.*?)<\/h1>/.exec(body)?.[1]?.replace(/<[^>]+>/g, '') ?? 'Document';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${docTitle}</title>
<style>
  body { font: 16px/1.6 system-ui, sans-serif; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; color-scheme: light dark; }
  pre { padding: 0.75rem; overflow-x: auto; background: #8881; border-radius: 6px; }
  code { font-family: ui-monospace, monospace; }
  blockquote { margin-left: 0; padding-left: 1rem; border-left: 4px solid #8886; }
  table { border-collapse: collapse; } th, td { border: 1px solid #8886; padding: 0.3rem 0.6rem; }
</style>
</head>
<body>
${body}
</body>
</html>
`;
}
