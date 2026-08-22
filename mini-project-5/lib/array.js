/**
 * @module array
 * Utility functions for working with arrays.
 */

/**
 * Splits an array into chunks of a given size.
 * @param {Array} arr - The array to chunk.
 * @param {number} size - The size of each chunk.
 * @returns {Array[]} Array of chunks.
 * @example chunk([1,2,3,4,5], 2) // [[1,2],[3,4],[5]]
 */
export function chunk(arr, size) {
  if (!Array.isArray(arr) || arr.length === 0) return [];
  if (!size || size < 1) return [arr];
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * Flattens an array one level deep.
 * @param {Array} arr - The array to flatten.
 * @returns {Array} Flattened array (one level only).
 * @example flatten([[1,2],[3,[4]]]) // [1,2,3,[4]]
 */
export function flatten(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.reduce((acc, val) => acc.concat(val), []);
}

/**
 * Groups an array of objects by a key.
 * @param {Object[]} arr - Array of objects.
 * @param {string} key - The key to group by.
 * @returns {Object} Object where each key maps to an array of matching items.
 * @example groupBy([{type:'a'},{type:'b'},{type:'a'}], 'type') // {a:[...],b:[...]}
 */
export function groupBy(arr, key) {
  if (!Array.isArray(arr) || !key) return {};
  return arr.reduce((acc, item) => {
    const group = item[key] ?? 'undefined';
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});
}

/**
 * Returns a new array with duplicate primitive values removed.
 * @param {Array} arr - The array to deduplicate.
 * @returns {Array} Array with unique values.
 * @example unique([1,1,2,3,2]) // [1,2,3]
 */
export function unique(arr) {
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr)];
}
