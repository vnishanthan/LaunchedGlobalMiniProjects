const VALID_CATEGORIES = ['health', 'work', 'learning', 'other'];
const VALID_FREQUENCIES = ['daily', 'weekly'];

export function validateHabitForm({ name, category, frequency }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!VALID_CATEGORIES.includes(category)) {
    errors.category = 'Please select a category.';
  }
  if (!VALID_FREQUENCIES.includes(frequency)) {
    errors.frequency = 'Please select a frequency.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
