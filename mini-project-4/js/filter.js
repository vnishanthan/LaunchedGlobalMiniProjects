export function filterByCategory(habits, category) {
  if (!category || category === 'all') return habits;
  return habits.filter(h => h.category === category);
}
