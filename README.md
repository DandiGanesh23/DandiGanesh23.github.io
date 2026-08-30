# Dandi Ganesh — Personal Portfolio Website

## Aim

The aim of this project is to build a clean, responsive personal portfolio website that:

- Presents Dandi Ganesh's profile as an aspiring full-stack developer — skills, projects, education, experience and contact details — in one place.
- Works flawlessly across desktop, tablet and mobile with a responsive, accessible interface.
- Showcases real projects (Student Course Portal & TaskFlow) with links to their GitHub repositories.
- Provides an ATS-friendly downloadable resume and a validated contact form for recruiters and collaborators.

## Architecture

The site is a static single-page application with no backend or build step:

```
Browser
   │  loads index.html
   ▼
Presentation (HTML5)
   Hero · About · Skills · Projects · Experience · Education · Contact · Footer
   │
   ▼
Styling (CSS3, layered)
   variables.css → base.css → layout.css → components.css → responsive.css
   (design tokens → primitives → sections → components → breakpoints)
   │
   ▼
Behaviour (JavaScript, modular)
   theme.js · nav.js · typing.js · reveal.js · form.js · main.js
   (theme toggle · menu/scroll-spy · typewriter · animations · validation · extras)
   │
   ▼
Assets
   Dandi_Ganesh_Resume.pdf  ·  profile photo (embedded as base64 in index.html)
```

- **Single file** — all sections live in `index.html`; no routing or server required.
- **Layered CSS** — design tokens are defined once in `variables.css` and reused everywhere, making the theme easy to change.
- **Modular JS** — each script handles one concern and they are loaded in dependency order.
- **No external data** — content is static, and the profile photo is embedded directly in the page.

## Project structure

```
portfolio/
├── index.html                  # Single-page app, all sections (photo embedded)
├── css/
│   ├── variables.css           # Design tokens (colors, spacing, fonts, themes)
│   ├── base.css                # Reset, typography, buttons, chips, utilities
│   ├── layout.css              # Header, hero, about, footer, floating elements
│   ├── components.css          # Skills, projects, timeline, forms
│   └── responsive.css          # Breakpoints & mobile navigation
├── js/
│   ├── theme.js                # Dark/light mode + persistence
│   ├── nav.js                  # Sticky header, mobile menu, scroll-spy
│   ├── typing.js               # Hero typewriter effect
│   ├── reveal.js               # Scroll reveals, counters, skill bars
│   ├── form.js                 # Form validation & submit simulation
│   └── main.js                 # Bootstrap: progress bar, back-to-top, year
├── assets/
│   └── Dandi_Ganesh_Resume.pdf # ATS-friendly downloadable resume
└── README.md
```

## Run locally

No dependencies or build tools needed — open `index.html` directly in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Then visit `http://localhost:8080`.

## Profile links

- GitHub — https://github.com/DandiGanesh23
- LinkedIn — https://www.linkedin.com/in/dandiganesh
- Email — dandiganesh401@gmail.com

## Tech used

HTML5 · CSS3 (custom properties, grid, flexbox, animations) · JavaScript (ES6+)