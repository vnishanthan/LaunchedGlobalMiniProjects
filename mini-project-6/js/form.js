/**
 * form.js
 * Client-side contact form validation with inline error messages.
 * Mini Project 6 — Personal Developer Portfolio
 *
 * Design decisions:
 * - `novalidate` on the form disables browser native popups (inconsistent UX).
 * - EMAIL_REGEX used in addition to type="email" because browser implementations
 *   of email validation differ (e.g. some accept "user@" as valid).
 * - Inline error messages (not alert()) keep focus on the field and
 *   are accessible via aria-live="polite" on the error spans.
 * - e.preventDefault() stops the default form submission so we control the UX.
 */

/** @type {RegExp} Validates the most common valid email shapes. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Marks an input as invalid and shows an error message below it.
 * @param {string} inputId - The id of the input element.
 * @param {string} msg     - The error message to display.
 */
function setError(inputId, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(`${inputId}-error`);

  if (input) {
    input.classList.add('form-group__input--error');
    input.setAttribute('aria-invalid', 'true');
  }
  if (error) {
    error.textContent = msg;
    error.style.display = 'block';
  }
}

/**
 * Removes all error states from form inputs.
 */
function clearErrors() {
  document.querySelectorAll('.form-group__input--error').forEach(el => {
    el.classList.remove('form-group__input--error');
    el.removeAttribute('aria-invalid');
  });

  document.querySelectorAll('.form-group__error').forEach(el => {
    el.textContent = '';
    el.style.display = 'none';
  });
}

/**
 * Attaches submit listener to the contact form.
 * On valid submission: hides form, shows success message.
 * On invalid: marks each field with an inline error.
 */
export function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('contact-success');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();

    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    let valid = true;

    if (!name) {
      setError('cf-name', 'Name is required.');
      valid = false;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      setError('cf-email', 'Enter a valid email address.');
      valid = false;
    }

    if (!message || message.length < 10) {
      setError('cf-message', 'Message must be at least 10 characters.');
      valid = false;
    }

    if (valid) {
      form.hidden = true;
      if (success) success.hidden = false;
    }
  });

  // Clear individual field error as user starts fixing it.
  ['cf-name', 'cf-email', 'cf-message'].forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;

    input.addEventListener('input', () => {
      input.classList.remove('form-group__input--error');
      input.removeAttribute('aria-invalid');
      const errorEl = document.getElementById(`${id}-error`);
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
      }
    });
  });
}
