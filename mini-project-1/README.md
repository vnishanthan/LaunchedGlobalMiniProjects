# TakshaEdu — Mini Project 1

A 4-page static HTML website for a fictional Indian ed-tech startup, built as Web Dev coursework.

**Theme:** Navy Blue + Saffron | **Fonts:** Poppins (headings) · Inter (body)

---

## Pages

### `index.html` — Home
The landing page. Introduces TakshaEdu with a full-width hero section, followed by:
- **Why TakshaEdu?** — 3 feature cards (Expert Instructors, Self-Paced, Hindi+English)
- **By the Numbers** — animated stats grid (50,000+ students, 120+ courses, 87% placement)
- **Testimonials** — 3 student quotes with left-border blockquote styling
- **Call to Action** — links to Contact and Courses pages

### `about.html` — About
Tells the company story and introduces the founding team:
- **Our Story** — narrative of how TakshaEdu started in Bengaluru in 2022
- **Mission & Vision** — company values with custom saffron bullet list
- **Meet the Team** — 3-column grid of team members with circular portrait photos

### `products.html` — Courses
Showcases the full course catalog and campus life:
- **Course Catalog Table** — 7 courses with duration, level, price (₹), language, and an Enquire link. Table includes striped rows, sticky navy header, and hover highlight.
- **Learning in Action Gallery** — 6-image CSS Grid gallery with captions
- **Enroll CTA** — prompts visitors to contact an advisor

### `contact.html` — Contact
Provides contact details and an enquiry form:
- **Find Us** — office address, email, phone, Hindi helpline, office hours
- **Contact Form** — collects name, email, phone (with format hint), course interest (dropdown), referral source (radio group), and message. On submit: shows a thank-you alert (demo behaviour — no backend).

---

## File Structure

```
Mini Project 1/
├── index.html
├── about.html
├── products.html
├── contact.html
├── base-template.html   ← reference skeleton (not a live page)
├── README.md
└── css/
    ├── base.css         ← shared: reset, variables, header, footer, buttons
    ├── index.css        ← home page styles
    ├── about.css        ← about page styles
    ├── products.css     ← courses + gallery styles
    └── contact.css      ← contact info + form styles
```

## Screenshots

| Home | About |
|---|---|
| ![Home page](screenshots/home.png) | ![About page](screenshots/about.png) |

| Courses | Contact |
|---|---|
| ![Courses page](screenshots/courses.png) | ![Contact page](screenshots/contact.png) |

## How to Open

Open any `.html` file directly in a browser — no server or build step needed.

## HTML & CSS Concepts Demonstrated

| Area | Concepts |
|---|---|
| **Semantic HTML** | `header`, `nav`, `main`, `footer`, `article`, `section`, `figure`, `address`, `blockquote`, `dl/dt/dd`, `fieldset/legend` |
| **Accessibility** | ARIA landmark roles, `aria-current="page"`, `aria-labelledby`, `aria-describedby`, skip-link, `:focus-visible` |
| **SEO** | Meta description, keywords, Open Graph tags |
| **CSS Layout** | Flexbox (nav, CTA), CSS Grid (feature cards, gallery, team, stats) |
| **CSS Variables** | Custom properties in `:root` for colors, fonts, spacing |
| **Responsive** | `@media` queries at 768px and 900px breakpoints |
| **Typography** | Google Fonts CDN, rem-based heading scale |
| **Form** | Input types, `autocomplete`, `pattern`, `required`, `accent-color`, `appearance: none` |
| **Table** | `border-collapse`, `scope`, `caption`, striped rows via `:nth-child(even)` |
