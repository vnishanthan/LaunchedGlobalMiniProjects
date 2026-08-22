import { load, save } from './store.js';

export function getHabits() {
  return load().habits;
}

export function addHabit({ name, category, frequency }) {
  const data = load();
  const habit = {
    id: crypto.randomUUID(),
    name: name.trim(),
    category,
    frequency,
    createdAt: today(),
    completions: []
  };
  data.habits.push(habit);
  save(data);
  return habit;
}

export function deleteHabit(id) {
  const data = load();
  data.habits = data.habits.filter(h => h.id !== id);
  save(data);
}

function today() {
  return new Date().toISOString().split('T')[0];
}
