# Markdown to HTML

A Markdown converter in about 200 lines of plain JavaScript, with a CLI that writes standalone HTML pages.

```bash
node projects/markdown-to-html/cli.js projects/markdown-to-html/examples/sample.md
# wrote projects/markdown-to-html/examples/sample.html

node projects/markdown-to-html/cli.js notes.md -o notes.html
node projects/markdown-to-html/cli.js notes.md --fragment     # body HTML only
cat notes.md | node projects/markdown-to-html/cli.js -         # stdin to stdout
node projects/markdown-to-html/cli.js notes.md --watch         # rebuild on save
```

## Supported Markdown

- Headings `#` to `######` (with `id` attributes for linking)
- Paragraphs, line breaks with two trailing spaces
- `**bold**`, `*italic*`, `_italic_`, `~~strikethrough~~`, `` `code` ``, backslash escapes
- Links `[text](url "title")`, images `![alt](src)`, autolinks `<https://...>`
- Fenced code blocks with a language class (` ```js `)
- Block quotes, including nested ones
- Ordered and unordered lists, nested by indentation, and task items `- [x]`
- Tables with column alignment
- Horizontal rules

Not supported: setext headings (underlined with `===`), reference-style links, and raw HTML (it is escaped on purpose).

## Safety

All text is HTML-escaped, and link and image URLs with schemes other than `http`, `https` and `mailto` (for example `javascript:`) are replaced with `#`. So `<script>` in a document stays visible text instead of running. Tests in `test/markdown.test.js` cover this.

## How it works

`toHtml` reads the document line by line and decides what block starts on each line (code fence, heading, quote, list, table or paragraph). Each block is rendered, and its text goes through `inline()`, which first moves code spans, escapes and links into a stash so later rules cannot touch their contents, then applies bold, italic and strikethrough with regular expressions, then puts the stash back.

## Ideas for extending it

- Add syntax highlighting for `js` code blocks with a small tokenizer.
- Generate a table of contents from the heading ids.
- Support front matter (`---` YAML block) for the page title.
