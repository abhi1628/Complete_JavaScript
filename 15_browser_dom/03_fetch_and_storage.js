// fetch and localStorage
// fetch returns a promise for a Response; check res.ok before reading the
// body. localStorage keeps strings per origin, so store JSON.

const status = document.querySelector('#status');
const posts = document.querySelector('#posts');

async function loadPosts() {
  status.textContent = 'Loading...';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    posts.replaceChildren(
      ...data.map((post) => {
        const card = document.createElement('article');
        card.className = 'card';
        const title = document.createElement('h3');
        title.textContent = post.title;
        const body = document.createElement('p');
        body.textContent = post.body;
        card.append(title, body);
        return card;
      }),
    );
    status.textContent = `Loaded ${data.length} posts`;
  } catch (err) {
    status.textContent = `Could not load posts: ${err.message}`;
    status.className = 'error';
  }
}

const KEY = 'js-lessons-notes';
const readNotes = () => JSON.parse(localStorage.getItem(KEY) ?? '[]');
const writeNotes = (notes) => localStorage.setItem(KEY, JSON.stringify(notes));

function renderNotes() {
  const ul = document.querySelector('#notes');
  ul.replaceChildren(
    ...readNotes().map((n) => {
      const li = document.createElement('li');
      li.textContent = n;
      return li;
    }),
  );
}

document.querySelector('#load').addEventListener('click', loadPosts);
document.querySelector('#forget').addEventListener('click', () => {
  localStorage.removeItem(KEY);
  renderNotes();
});
document.querySelector('#note-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#note');
  if (!input.value.trim()) return;
  writeNotes([...readNotes(), input.value.trim()]);
  input.value = '';
  renderNotes();
});

renderNotes();
