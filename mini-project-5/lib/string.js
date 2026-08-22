/**
 * @module string
 * Utility functions for working with strings.
 */

/**
 * Converts a string to a URL-friendly slug.
 * @param {string} str
 * @returns {string}
 * @example slugify('Hello World!') // 'hello-world'
 */
export function slugify(str) {
  if (str == null) return '';
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncates a string to maxLen characters and appends '...' if clipped.
 * @param {string} str
 * @param {number} maxLen
 * @returns {string}
 * @example truncate('Hello world', 7) // 'Hello w...'
 */
export function truncate(str, maxLen) {
  if (str == null) return '';
  const s = String(str);
  if (!maxLen || maxLen >= s.length) return s;
  return s.slice(0, maxLen) + '...';
}

/**
 * Capitalises the first letter of a string and lowercases the rest.
 * @param {string} str
 * @returns {string}
 * @example capitalise('hELLO') // 'Hello'
 */
export function capitalise(str) {
  if (str == null) return '';
  const s = String(str);
  if (!s.length) return '';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

/**
 * Counts the number of words in a string.
 * @param {string} str
 * @returns {number}
 * @example wordCount('  hello   world  ') // 2
 */
export function wordCount(str) {
  if (str == null) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}
