import { isCompletedToday, getStreak, getProgress } from './completions.js';

export function renderList(habits, onToggle, onDelete) {
  const list = document.getElementById('habit-list');
  if (!list) return;

  if (habits.length === 0) {
    list.innerHTML = '<p class="empty-state">No habits yet. Add one above!</p>';
    return;
  }

  list.innerHTML = habits.map(h => {
    const done = isCompletedToday(h);
    const streak = getStreak(h);
    const progress = getProgress(h);
    return `
      <div class="habit-card ${done ? 'habit-card--done' : ''}" data-id="${h.id}">
        <div class="habit-card__header">
          <div>
            <h3 class="habit-card__name">${h.name}</h3>
            <span class="habit-card__meta">${h.category} · ${h.frequency}</span>
          </div>
          <div class="habit-card__actions">
            <label class="checkbox-label">
              <input type="checkbox" class="js-toggle" data-id="${h.id}" ${done ? 'checked' : ''}>
              <span>${done ? 'Done today' : 'Mark done'}</span>
            </label>
            <button class="btn-delete js-delete" data-id="${h.id}" aria-label="Delete habit">✕</button>
          </div>
        </div>
        <div class="habit-card__stats">
          <span class="streak">🔥 ${streak} day streak</span>
          <div class="progress-bar" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar__fill" style="width: ${progress}%"></div>
          </div>
          <span class="progress-label">${progress}% this week</span>
        </div>
      </div>
    `;
  }).join('');

  // Attach events via event delegation on the list
  list.querySelectorAll('.js-toggle').forEach(cb => {
    cb.addEventListener('change', () => onToggle(cb.dataset.id));
  });
  list.querySelectorAll('.js-delete').forEach(btn => {
    btn.addEventListener('click', () => onDelete(btn.dataset.id));
  });
}

export function showErrors(errors) {
  clearErrors();
  Object.entries(errors).forEach(([field, msg]) => {
    const el = document.getElementById(`error-${field}`);
    if (el) { el.textContent = msg; el.style.display = 'block'; }
  });
}

export function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => {
    el.textContent = '';
    el.style.display = 'none';
  });
}
