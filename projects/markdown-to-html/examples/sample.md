# Markdown to HTML

A small converter written in **plain JavaScript**, with _no dependencies_.

## Features

- Headings, paragraphs and `inline code`
- Lists, including nested ones
  - like this one
  - [x] and task items
- [Links](https://developer.mozilla.org) and <https://nodejs.org>

1. Ordered lists
2. Block quotes
3. Tables

> Simple things should be simple,
> complex things should be possible.

```js
const greet = (name) => `Hello, ${name}!`;
console.log(greet('<world>'));
```

| Feature | Supported | Notes |
| :------ | :-------: | ----: |
| Tables  | yes | with alignment |
| HTML    | no  | input is escaped: <b>stays text</b> |

---

~~Old~~ New, with an escaped \*asterisk\*.
