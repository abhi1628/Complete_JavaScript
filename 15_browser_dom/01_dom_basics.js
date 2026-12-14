// DOM basics
// querySelector finds elements, createElement and append build new ones,
// textContent sets text safely (innerHTML would parse markup from user data).

const list = document.querySelector('#list');
const count = document.querySelector('#count');
const fruits = ['mango', 'guava', 'jackfruit', 'lychee'];

function render() {
  count.textContent = `${list.children.length} item(s)`;
}

function addItem(text) {
  const li = document.createElement('li');
  li.textContent = text;
  li.dataset.created = new Date().toLocaleTimeString(); // data-created attribute
  li.title = `added at ${li.dataset.created}`;
  li.addEventListener('click', () => li.classList.toggle('done'));
  list.append(li);
  render();
}

document.querySelector('#add').addEventListener('click', () => {
  addItem(fruits[list.children.length % fruits.length]);
});

document.querySelector('#clear').addEventListener('click', () => {
  list.replaceChildren();
  render();
});

fruits.slice(0, 2).forEach(addItem);
