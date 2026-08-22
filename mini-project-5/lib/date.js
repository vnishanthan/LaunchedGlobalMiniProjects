/**
 * @module date
 * Utility functions for working with dates.
 */

/**
 * Returns how many days ago a date string (YYYY-MM-DD) was from today.
 * @param {string} dateStr - ISO date string
 * @returns {number}
 * @example daysAgo('2026-07-20') // 6  (if today is 2026-07-26)
 */
export function daysAgo(dateStr) {
  if (!dateStr) return 0;
  const past = new Date(dateStr);
  if (isNaN(past)) return 0;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  past.setHours(0, 0, 0, 0);
  return Math.round((now - past) / (1000 * 60 * 60 * 24));
}

/**
 * Formats a date string into a human-readable format.
 * @param {string} dateStr - ISO date string (YYYY-MM-DD)
 * @param {'DD/MM/YYYY'|'MMM DD, YYYY'|'YYYY-MM-DD'} [format='DD/MM/YYYY']
 * @returns {string}
 * @example formatDate('2026-07-26', 'MMM DD, YYYY') // 'Jul 26, 2026'
 */
export function formatDate(dateStr, format = 'DD/MM/YYYY') {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d)) return '';
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthShort = monthNames[d.getUTCMonth()];

  switch (format) {
    case 'DD/MM/YYYY': return `${day}/${month}/${year}`;
    case 'MMM DD, YYYY': return `${monthShort} ${day}, ${year}`;
    case 'YYYY-MM-DD': return `${year}-${month}-${day}`;
    default: return `${day}/${month}/${year}`;
  }
}
