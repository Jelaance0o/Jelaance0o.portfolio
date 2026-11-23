# JELAANCE0O — Creative Developer Portfolio
Frontend-only React portfolio: deep-space background, reactive stars, editorial motion, and a Web3Forms contact form.
**Stack:** React · Vite · JavaScript · plain CSS · GSAP + ScrollTrigger · Lenis · React Router. No backend.

## What changed in this version
- Removed the Express/MongoDB/Redis/JWT backend and admin dashboard (and their files). Contact now uses **Web3Forms**.
- Dark-space atmosphere (near-black, no blue), canvas star field with mouse/touch reaction.
- Hero: "BUILDING / DIGITAL / EXPERIENCES." with a timed clip-path reveal; scroll zoom-out of the hero object.
- Work: pinned horizontal track on desktop, flying cards, swipe carousel on mobile.
- Removed the dark→white scroll theme, the GitHub section, long nav (now JELAANCE0O · WORK · ABOUT · CONTACT · RESUME ↗), and the browser scrollbar (scrolling still works).
- Existing layout, typography, sections and data architecture are unchanged otherwise.

## Local development
```bash
git clone <repository-url> && cd <project-folder>
npm install
cp .env.example .env   # add your Web3Forms key
npm run dev            # build: npm run build · preview: npm run preview
```
## Web3Forms setup
1. Go to https://web3forms.com, enter the email that should receive messages; the **access key** is emailed to you.
2. Put it in `.env`: `VITE_WEB3FORMS_ACCESS_KEY=your_key` (`.env` is git-ignored; `.env.example` is committed).
3. In production add the same variable in your host's dashboard and redeploy (Vite reads it at build time). In Web3Forms you can restrict the key to your domain.
The key is a public form identifier (it ships in the bundle) — that's how Web3Forms works; abuse is limited by their dashboard settings and the honeypot field. Without a key the form shows the error state and an email fallback.

## Configuration
- **Socials:** `src/data/socials.js` — email, LinkedIn, Instagram, GitHub set; `x: ""` (hidden until you add the URL).
- **Resume:** put the PDF in `public/resume/` and set `resumeUrl` in `src/data/site.js` (opens in a new tab).
- **Projects:** `src/data/projects.js` (`status: "live"` → shown; `"coming-soon"` → teaser slot). **Stack:** `src/data/stack.js`.

## Systems (details in `docs/interactions.md`, `docs/frontend-flow.md`)
Star field: `animations/starfield.js` · Hero reveal: `animations/hero.js` · Scroll zoom, pins, flying cards, horizontal tracks: `animations/motion.js` · Mobile: no pins, native swipe carousel, fewer stars, no custom cursor.
**Performance:** one canvas + shared GSAP ticker, transform/opacity/clip-path animations, lazy routes, Lenis tuned (lerp 0.16) to feel immediate, reduced counts on mobile. Optimize images (WebP/AVIF, lazy) when you add them.
**Accessibility:** semantic HTML, labelled inputs, focus states, `prefers-reduced-motion` support (static stars, no pin/zoom/flying).
## Deployment
Vercel / Netlify / Cloudflare Pages: build `npm run build`, output `dist`, add an SPA rewrite to `/index.html` (for `/projects`), set `VITE_WEB3FORMS_ACCESS_KEY`.
## Testing
Not yet performance-tested: run Lighthouse (mobile), DevTools Performance with CPU/network throttling, reduced-motion emulation and a real phone before relying on it.
