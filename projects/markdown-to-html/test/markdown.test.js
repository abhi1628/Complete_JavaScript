import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { toHtml, toDocument, inline, safeUrl } from '../markdown.js';

describe('inline formatting', () => {
  const cases = [
    ['**bold** and *italic*', '<strong>bold</strong> and <em>italic</em>'],
    ['__bold__ and _italic_', '<strong>bold</strong> and <em>italic</em>'],
    ['snake_case_name stays', 'snake_case_name stays'],
    ['`a < b` and `**not bold**`', '<code>a &lt; b</code> and <code>**not bold**</code>'],
    ['[MDN](https://developer.mozilla.org "docs")', '<a href="https://developer.mozilla.org" title="docs">MDN</a>'],
    ['[**strong link**](/x)', '<a href="/x"><strong>strong link</strong></a>'],
    ['![logo](img/logo.png)', '<img src="img/logo.png" alt="logo">'],
    ['~~gone~~', '<del>gone</del>'],
    ['\\*literal\\*', '*literal*'],
    ['<https://nodejs.org>', '<a href="https://nodejs.org">https://nodejs.org</a>'],
  ];
  for (const [md, html] of cases) it(md, () => assert.equal(inline(md), html));
});

describe('safety', () => {
  it('escapes raw HTML', () => {
    assert.equal(toHtml('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
  });
  it('drops dangerous URL schemes', () => {
    assert.equal(safeUrl('javascript:alert(1)'), '#');
    assert.equal(safeUrl(' JAVASCRIPT:alert(1)'), '#');
    assert.equal(safeUrl('data:text/html;base64,xx'), '#');
    assert.equal(inline('[x](javascript:alert(1))').includes('javascript'), false);
  });
  it('keeps relative, anchor and mailto links', () => {
    for (const url of ['docs/a.html', '#top', 'mailto:a@b.co', '../up']) assert.equal(safeUrl(url), url);
  });
});

describe('blocks', () => {
  it('renders headings with ids', () => {
    assert.equal(toHtml('## Getting started ##'), '<h2 id="getting-started">Getting started</h2>');
  });

  it('joins paragraph lines and splits on blank lines', () => {
    assert.equal(toHtml('one\ntwo\n\nthree'), '<p>one\ntwo</p>\n<p>three</p>');
  });

  it('renders fenced code without formatting it', () => {
    assert.equal(toHtml('```js\nconst a = **b** < c;\n```'), '<pre><code class="language-js">const a = **b** &lt; c;</code></pre>');
  });

  it('renders nested lists', () => {
    const html = toHtml('- a\n  - b\n  - c\n- d');
    assert.equal(html, '<ul>\n<li>a<ul>\n<li>b</li>\n<li>c</li>\n</ul></li>\n<li>d</li>\n</ul>');
  });

  it('keeps the start number of ordered lists', () => {
    assert.match(toHtml('3. three\n4. four'), /^<ol start="3">/);
  });

  it('renders task list items', () => {
    assert.match(toHtml('- [x] done\n- [ ] todo'), /<input type="checkbox" disabled checked> done/);
  });

  it('renders nested block quotes', () => {
    assert.equal(toHtml('> outer\n> > inner'), '<blockquote>\n<p>outer</p>\n<blockquote>\n<p>inner</p>\n</blockquote>\n</blockquote>');
  });

  it('renders tables with alignment', () => {
    const html = toHtml('| a | b |\n|:--|--:|\n| 1 | 2 |');
    assert.match(html, /<th style="text-align: left">a<\/th><th style="text-align: right">b<\/th>/);
    assert.match(html, /<td style="text-align: left">1<\/td>/);
  });

  it('does not mistake a pipe followed by a rule for a table', () => {
    assert.equal(toHtml('a | b\n\n---'), '<p>a | b</p>\n<hr>');
  });

  it('renders horizontal rules', () => assert.equal(toHtml('***'), '<hr>'));
});

describe('documents', () => {
  it('takes the title from the first h1', async () => {
    const md = await readFile(new URL('../examples/sample.md', import.meta.url), 'utf8');
    const doc = toDocument(md);
    assert.match(doc, /<title>Markdown to HTML<\/title>/);
    assert.match(doc, /&lt;b&gt;stays text&lt;\/b&gt;/);
    assert.equal((doc.match(/<table>/g) ?? []).length, 1);
  });
});
