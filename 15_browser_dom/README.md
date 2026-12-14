# 15. JavaScript in the browser

The original repository ran in the browser with `prompt()` and `console.log`. These lessons cover what browsers add on top of the language: the DOM, events, forms, `fetch`, `localStorage` and canvas.

ES modules do not load from `file://` URLs, so serve the repository root over HTTP:

```bash
npx serve .              # or: python -m http.server 8000
```

then open `http://localhost:3000/15_browser_dom/` (or port 8000). `05_number_programs.html` imports the same modules that run in Node from folder 05, which shows why the lessons keep their demo code inside `if (import.meta.main)`.

Use `textContent` for user data. `innerHTML` parses markup and is an XSS risk.

## Files

| File | Topic |
| --- | --- |
| [`01_dom_basics.js`](01_dom_basics.js) | DOM basics |
| [`02_events_and_forms.js`](02_events_and_forms.js) | Events and forms |
| [`03_fetch_and_storage.js`](03_fetch_and_storage.js) | fetch and localStorage |
| [`04_canvas_animation.js`](04_canvas_animation.js) | Canvas and requestAnimationFrame |
| [`05_number_programs.js`](05_number_programs.js) | The original number programs, in the browser |

Each `.js` file has a matching `.html` page; start from [`index.html`](index.html).

## Run

```bash
npx serve .   # from the repository root, then open /15_browser_dom/
```

## Exercises

1. Add "edit" to the list in `01_dom_basics.js` (double-click an item to rename it).
2. Show a live character count under a textarea, turning red over 140.
3. Save the canvas animation settings (ball count, speed) in localStorage.
