/**
 * animations.js
 * Scroll-based reveal animations using the Intersection Observer API.
 * Mini Project 6 — Personal Developer Portfolio
 *
 * Why Intersection Observer instead of scroll events?
 * - No continuous firing on every scroll pixel — zero layout thrashing.
 * - Browser-native: runs off the main thread and batches observations.
 * - Built-in threshold control: trigger at 10% visible, not 0% or 100%.
 */

/**
 * Watches all `.reveal` elements and adds `.is-visible` when they enter
 * the viewport. Each element animates exactly once (unobserved after reveal).
 */
export function initScrollReveal() {
  // Respect reduced-motion preference — skip animation setup entirely.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Unobserve so we don't re-animate if the user scrolls back up.
        observer.unobserve(entry.target);
      }
    });
  }, {
    // Fire when at least 10% of the element is in the viewport.
    threshold: 0.1,
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/**
 * Watches the skills section and calls `onVisible` once when it enters view.
 * This triggers the skill bar animation at the right moment.
 *
 * @param {Function} onVisible - Callback to invoke when skills section is visible.
 */
export function initSkillsObserver(onVisible) {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  // If reduced motion is preferred, run the callback immediately so
  // the bars are filled (we still want the final state visible).
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onVisible();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        onVisible();
        // Animate once only.
        observer.unobserve(entry.target);
      }
    });
  }, {
    // Fire when 20% of the skills section is visible for a
    // more deliberate trigger — gives the user a moment to see the grid.
    threshold: 0.2,
  });

  observer.observe(skillsSection);
}
