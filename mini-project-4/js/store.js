const STORAGE_KEY = 'habit-tracker';

export function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? { habits: [] };
  } catch {
    return { habits: [] };
  }
}

export function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
