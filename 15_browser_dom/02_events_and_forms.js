// Events and forms
// submit events, FormData, built-in constraint validation, and event
// delegation (one listener on a parent handles clicks on all children).

const form = document.querySelector('#signup');
const errors = document.querySelector('#errors');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page reload
  const problems = [...form.elements]
    .filter((el) => el.name && !el.checkValidity())
    .map((el) => `${el.name}: ${el.validationMessage}`);
  if (problems.length) {
    errors.textContent = problems.join(' | ');
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  errors.textContent = '';
  form.insertAdjacentHTML('afterend', '<p class="card"></p>');
  form.nextElementSibling.textContent = `Welcome, ${data.name} (${data.email})`;
  form.reset();
});

document.querySelector('#buttons').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-color]');
  if (!button) return;
  const swatch = document.querySelector('#swatch');
  swatch.style.borderColor = button.dataset.color;
  swatch.textContent = `Selected ${button.textContent}`;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') form.reset();
});
