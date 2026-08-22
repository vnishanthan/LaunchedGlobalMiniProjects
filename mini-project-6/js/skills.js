/**
 * skills.js
 * Renders the skills grid and animates progress bars.
 * Mini Project 6 — Personal Developer Portfolio
 */

const SKILLS = [
  { name: 'HTML5',            level: 90, category: 'Languages'     },
  { name: 'CSS3',             level: 85, category: 'Languages'     },
  { name: 'JavaScript',       level: 80, category: 'Languages'     },
  { name: 'BEM',              level: 85, category: 'Methodology'   },
  { name: 'Responsive Design',level: 88, category: 'Methodology'   },
  { name: 'Flexbox / Grid',   level: 85, category: 'Methodology'   },
  { name: 'ES Modules',       level: 78, category: 'JavaScript'    },
  { name: 'localStorage API', level: 80, category: 'JavaScript'    },
  { name: 'Git & GitHub',     level: 75, category: 'Tools'         },
  { name: 'Netlify',          level: 70, category: 'Tools'         },
  { name: 'Lighthouse',       level: 72, category: 'Tools'         },
  { name: 'Accessibility',    level: 78, category: 'Web Standards' },
];

/**
 * Renders skill cards into the provided container element.
 * @param {HTMLElement} container - The grid container to populate.
 */
export function renderSkills(container) {
  if (!container) return;

  container.innerHTML = SKILLS.map(s => `
    <div class="skill-item reveal" data-level="${s.level}">
      <div class="skill-item__header">
        <span class="skill-item__name">${s.name}</span>
        <span class="skill-item__level">${s.level}%</span>
      </div>
      <div
        class="skill-item__bar"
        role="progressbar"
        aria-valuenow="${s.level}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="${s.name} proficiency: ${s.level}%">
        <div class="skill-item__fill" style="width: 0%"></div>
      </div>
    </div>
  `).join('');
}

/**
 * Animates each skill progress bar to its target width.
 * Called after the skills section scrolls into view.
 * @param {HTMLElement} container - The grid container holding skill items.
 */
export function animateSkills(container) {
  if (!container) return;

  container.querySelectorAll('.skill-item').forEach(item => {
    const fill = item.querySelector('.skill-item__fill');
    const level = item.dataset.level;
    if (!fill || !level) return;

    fill.style.transition = 'width 0.8s ease-out';
    fill.style.width = `${level}%`;
  });
}
