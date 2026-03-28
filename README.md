# Mojito Cocktails — Premium Landing Page

Cinematic, Awwwards-level landing page for a premium cocktail brand. Dark glassmorphism theme with neon-green accents, GSAP scroll-triggered animations, and responsive design.

![Tech](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=fff)
![Tech](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff)
![Tech](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000)
![Tech](https://img.shields.io/badge/GSAP-88CE02?logoColor=fff)

---

## Sections

| Section   | Features                                                    |
|-----------|-------------------------------------------------------------|
| Loader    | Animated ring + letter, fade transition                     |
| Navbar    | Glassmorphism, smooth-scroll, active link tracking          |
| Hero      | Canvas particles, staggered text, scroll parallax           |
| Cocktails | 6 cards, 3D tilt, glow hover, staggered ScrollTrigger       |
| About     | Split-text animation, counter snap, pinned image            |
| Art       | 8-card grid, parallax per image, hover overlay              |
| Contact   | Floating labels, animated underline, submit feedback        |
| Footer    | Social links, nav, branding                                 |

---

## Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- Internet connection (GSAP loads from CDN)

---

## Run Locally

### Option 1 — Live Server (recommended)

```bash
npm install -g live-server
cd GSAP
live-server
```

Opens at `http://127.0.0.1:8080` with hot reload.

### Option 2 — Python

```bash
cd GSAP
python -m http.server 8080
```

Open `http://localhost:8080`.

### Option 3 — Just open the file

Double-click `index.html`. Works in most browsers (may block CDN scripts in some).

---

## Run with Docker

### Build

```bash
docker build -t mojito-cocktails .
```

### Run

```bash
docker run -d -p 8080:80 --name mojito mojito-cocktails
```

Open `http://localhost:8080`.

### Stop & Remove

```bash
docker stop mojito
docker rm mojito
```

### Rebuild after changes

```bash
docker stop mojito && docker rm mojito
docker build -t mojito-cocktails .
docker run -d -p 8080:80 --name mojito mojito-cocktails
```

---

## File Structure

```
GSAP/
├── index.html       → semantic HTML, all sections
├── style.css        → dark theme, glassmorphism, responsive
├── main.js          → GSAP animations, ScrollTrigger, particles
├── Dockerfile       → nginx:alpine container
├── .dockerignore    → build exclusions
└── README.md        → documentation
```

---

## Tech Stack

- **HTML5** — semantic markup
- **CSS3** — custom properties, glassmorphism, grid, media queries
- **Vanilla JS** — ES6+, IIFE module pattern
- **GSAP 3.12** — from CDN (no install needed)
  - `gsap.timeline()` — sequenced entrance animations
  - `ScrollTrigger` — scroll-driven reveals, parallax, pinning
  - `ScrollToPlugin` — smooth anchor scrolling
- **Nginx** (Docker) — production static file server

---

## Customization

| What              | Where                        |
|-------------------|------------------------------|
| Colors / tokens   | `style.css` → `:root` block  |
| Fonts             | `index.html` → Google Fonts `<link>` |
| Cocktail data     | `index.html` → `.card` articles |
| Art images        | `index.html` → `.art-item` divs |
| Animations timing | `main.js` → timelines         |
| Particle count    | `main.js` → `const N = 55`   |

---

## License

MIT
