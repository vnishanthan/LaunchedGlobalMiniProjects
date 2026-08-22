import { getHabits, addHabit, deleteHabit } from './habits.js';
import { toggleCompletion } from './completions.js';
import { filterByCategory } from './filter.js';
import { validateHabitForm } from './validate.js';
import { renderList, showErrors, clearErrors } from './ui.js';

let currentFilter = 'all';

function render() {
  const habits = filterByCategory(getHabits(), currentFilter);
  renderList(habits, handleToggle, handleDelete);
}

function handleToggle(id) {
  toggleCompletion(id);
  render();
}

function handleDelete(id) {
  if (confirm('Delete this habit?')) {
    deleteHabit(id);
    render();
  }
}

// Form submit
const form = document.getElementById('habit-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  clearErrors();
  const formData = {
    name: document.getElementById('input-name').value,
    category: document.getElementById('input-category').value,
    frequency: document.getElementById('input-frequency').value,
  };
  const { valid, errors } = validateHabitForm(formData);
  if (!valid) { showErrors(errors); return; }
  addHabit(formData);
  form.reset();
  render();
});

// Filter buttons
document.getElementById('filter-bar').addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('filter-btn--active'));
  btn.classList.add('filter-btn--active');
  render();
});

// Initial render
render();
