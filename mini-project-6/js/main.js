/**
 * main.js
 * Entry point for the portfolio. Orchestrates all JS modules.
 * Mini Project 6 — Personal Developer Portfolio
 *
 * Using `type="module"` in the HTML script tag means:
 * - This file is deferred automatically (no render-blocking).
 * - We can use ES module `import` / `export` syntax natively.
 * - Each file is its own module scope — no global namespace pollution.
 */

import { renderSkills, animateSkills } from './skills.js';
import { initScrollReveal, initSkillsObserver } from './animations.js';
import { initContactForm } from './form.js';

/* ── Project Data ───────────────────────────────────────────────────── */

/**
 * @typedef {Object} Project
 * @property {string}   number      - Zero-padded display number ("01")
 * @property {string}   name        - Project title
 * @property {string}   description - One-line summary
 * @property {string[]} tags        - Tech tags shown as pills
 * @property {string}   url         - Live project URL
 * @property {string}   lighthouse  - Lighthouse score or '--' if not yet run
 */

/** @type {Project[]} */
const PROJECTS = [
  {
    number: '01',
    name: 'TakshaEdu',
    description: '4-page static site for a fictional Indian ed-tech startup.',
    tags: ['HTML', 'CSS', 'Flexbox', 'CSS Grid'],
    url: 'https://vnishanthan.github.io/LaunchedGlobalMiniProjects/mini-project-1/',
    lighthouse: '--',
  },
  {
    number: '02',
    name: 'Navarasa',
    description: 'Fully responsive restaurant landing page with BEM and CSS animations.',
    tags: ['HTML', 'CSS', 'BEM', 'Animations', 'Responsive'],
    url: 'https://vnishanthan.github.io/LaunchedGlobalMiniProjects/mini-project-2/',
    lighthouse: '--',
  },
  {
    number: '03',
    name: 'UI Component Showcase',
    description: '8 reusable UI components built from scratch with CSS custom properties.',
    tags: ['HTML', 'CSS', 'BEM', 'CSS Variables'],
    url: 'https://vnishanthan.github.io/LaunchedGlobalMiniProjects/mini-project-3/',
    lighthouse: '--',
  },
  {
    number: '04',
    name: 'Habit Tracker',
    description: 'CRUD habit tracker SPA with localStorage persistence and streak logic.',
    tags: ['HTML', 'CSS', 'JS', 'ES Modules', 'localStorage'],
    url: 'https://vnishanthan.github.io/LaunchedGlobalMiniProjects/mini-project-4/',
    lighthouse: '--',
  },
  {
    number: '05',
    name: 'JS Utility Library',
    description: '13 documented pure utility functions with a live test runner.',
    tags: ['JavaScript', 'ES Modules', 'JSDoc', 'Pure Functions'],
    url: 'https://vnishanthan.github.io/LaunchedGlobalMiniProjects/mini-project-5/',
    lighthouse: '--',
  },
];

/* ── Render Functions ───────────────────────────────────────────────── */

/**
 * Builds and injects project cards into #projects-grid.
 * Each card is an <a> tag (fully keyboard-accessible with focus-visible styles).
 */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(p => `
    <a
      href="${p.url}"
      class="project-card reveal"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="${p.name} — view live project">
      <div class="project-card__header">
        <span class="project-card__number">${p.number}</span>
        <span class="project-card__lighthouse" title="Lighthouse performance score">&#9889; ${p.lighthouse}</span>
      </div>
      <h3 class="project-card__name">${p.name}</h3>
      <p class="project-card__desc">${p.description}</p>
      <div class="project-card__tags" aria-label="Technologies used">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <span class="project-card__arrow" aria-hidden="true">&#8599;</span>
    </a>
  `).join('');
}

/* ── Initialise ─────────────────────────────────────────────────────── */

// Render project cards (DOM must be ready — module scripts are deferred).
renderProjects();

// Render skill bars (fills are at 0%; animation fires on scroll).
const skillsGrid = document.getElementById('skills-grid');
renderSkills(skillsGrid);

// Animate skill bars once the skills section scrolls into view.
initSkillsObserver(() => animateSkills(skillsGrid));

// Add `.is-visible` to `.reveal` elements on scroll.
initScrollReveal();

// Wire up the contact form validation.
initContactForm();
