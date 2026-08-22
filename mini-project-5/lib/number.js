/**
 * @module number
 * Utility functions for working with numbers.
 */

/**
 * Clamps a number between min and max (inclusive).
 * @param {number} val
 * @param {number} min
 * @param {number} max
 * @returns {number}
 * @example clamp(15, 0, 10) // 10
 */
export function clamp(val, min, max) {
  if (val == null || isNaN(val)) return min ?? 0;
  return Math.min(max, Math.max(min, Number(val)));
}

/**
 * Formats a number as a currency string using the Intl API.
 * @param {number} amount
 * @param {string} [locale='en-IN']
 * @param {string} [currency='INR']
 * @returns {string}
 * @example formatCurrency(1234.5, 'en-IN', 'INR') // '₹1,234.50'
 */
export function formatCurrency(amount, locale = 'en-IN', currency = 'INR') {
  if (amount == null || isNaN(amount)) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(Number(amount));
}

/**
 * Returns a random integer between min and max (both inclusive).
 * @param {number} min
 * @param {number} max
 * @returns {number}
 * @example randomBetween(1, 6) // 4
 */
export function randomBetween(min, max) {
  if (min == null || max == null) return 0;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
