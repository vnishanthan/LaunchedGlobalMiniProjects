import { load, save } from './store.js';

function today() {
  return new Date().toISOString().split('T')[0];
}

export function isCompletedToday(habit) {
  return habit.completions.includes(today());
}

export function toggleCompletion(habitId) {
  const data = load();
  const habit = data.habits.find(h => h.id === habitId);
  if (!habit) return;
  const t = today();
  if (habit.completions.includes(t)) {
    habit.completions = habit.completions.filter(d => d !== t);
  } else {
    habit.completions.push(t);
  }
  save(data);
}

export function getStreak(habit) {
  const set = new Set(habit.completions);
  let streak = 0;
  const d = new Date();
  while (true) {
    const key = d.toISOString().split('T')[0];
    if (!set.has(key)) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function getProgress(habit) {
  // Count completions in the current week (Mon–Sun)
  const now = new Date();
  const dayOfWeek = now.getDay() === 0 ? 7 : now.getDay(); // Mon=1..Sun=7
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek + 1);
  monday.setHours(0, 0, 0, 0);

  const thisWeek = habit.completions.filter(d => new Date(d) >= monday);
  const target = habit.frequency === 'daily' ? 7 : 1;
  return Math.min(100, Math.round((thisWeek.length / target) * 100));
}
