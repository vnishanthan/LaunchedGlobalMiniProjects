# Personal Developer Portfolio — Mini Project 6

A fully responsive personal portfolio website with animated hero, skills grid, projects showcase, and contact form.

**Live:** https://vnishanthan.netlify.app (deploy to Netlify — see [docs/LEARNING.md](docs/LEARNING.md) for steps)

---

## Sections

| Section | What it does |
|---|---|
| Hero | Animated name, typewriter-style role with blinking cursor, CTA buttons |
| About | Photo + bio, 2-column desktop layout |
| Skills | 12 skills as animated progress bars — bars fill on scroll via Intersection Observer |
| Projects | Cards linking to all 5 mini projects |
| Contact | Client-side validated form with inline error messages |

---

## Tech

HTML · CSS · Vanilla JavaScript (ES Modules) · Intersection Observer API

No frameworks. No build tools. No dependencies.

---

## Lighthouse target

85+ on Performance and Accessibility.

Key decisions that support this target:
- All images have explicit `width` and `height` attributes (prevents CLS)
- `loading="lazy"` only on below-the-fold images
- Google Fonts loaded with `display=swap`
- `<script type="module">` defers JS automatically (no render-blocking)
- Semantic HTML landmarks + ARIA attributes for accessibility
- `prefers-reduced-motion` media query disables all animations for users who prefer it

---

## File structure

```
mini-project-6/
├── index.html          All five sections, semantic markup, meta tags
├── css/
│   └── styles.css      Full stylesheet: layout, animations, responsive, theming
├── js/
│   ├── main.js         Entry point — imports all modules, renders projects
│   ├── skills.js       Skills data, renderSkills(), animateSkills()
│   ├── animations.js   Intersection Observer scroll reveal + skills bar trigger
│   └── form.js         Contact form validation + inline errors
├── netlify.toml        Netlify publish config + SPA redirect rule
├── docs/
│   └── LEARNING.md     Full learning reference with interview concepts
└── README.md           This file
```

---

## How to open locally

Open `index.html` directly in any modern browser.

Note: ES Modules require a server in Chrome when opened via `file://`. Use the VS Code **Live Server** extension or any local HTTP server:

```bash
# Python 3
python -m http.server 3000
# Then open http://localhost:3000/mini-project-6/
```

---

## Deploy to Netlify

1. Push this repo to GitHub (or it's already there as `LaunchedGlobalMiniProjects`).
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Connect GitHub and select the `LaunchedGlobalMiniProjects` repository.
4. Set **Base directory** to `mini-project-6`.
5. Set **Publish directory** to `.` (dot — meaning the base directory itself).
6. Click **Deploy site**.

Netlify will assign a URL like `random-name.netlify.app`. You can rename it to `vnishanthan.netlify.app` under **Site settings → Site details → Change site name**.

Every future `git push` to `main` redeploys automatically.

---

## Key JavaScript concepts used

- **ES Modules** (`import`/`export`) — 4 files, each with one responsibility
- **Intersection Observer API** — scroll reveal animations, skill bar trigger
- **`prefers-reduced-motion`** — checked in JS and CSS to disable animations
- **Client-side form validation** — custom regex, inline errors, `aria-live` for screen readers

See [docs/LEARNING.md](docs/LEARNING.md) for full explanations of every concept.
