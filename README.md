# The Ink Portfolio

**Nityam Jain** — Cybersecurity Architect, Applied AI Builder & Author

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

A portfolio that isn't laid out so much as *written*. Every heading, the big "portfolio" logo and
the section reveals are inked live in the browser by a fountain pen that follows your scroll — and
scroll back up, and the pen rewinds.

GitHub: [github.com/N1tyamz](https://github.com/N1tyamz) · Email: [nityamjain62@gmail.com](mailto:nityamjain62@gmail.com)

## What's in it

- **Hero** — the greeting types itself in, "portfolio" is hand-lettered onto a canvas stroke by
  stroke, then the headline, subline and actions stagger in behind the pen.
- **Four ink colours** — click the ink bottle in the hero to cycle between blue-black, cobalt,
  tomato and emerald. The whole page (pen, headings, logo, accents) re-inks instantly, and your
  choice is remembered in `localStorage`.
- **Doodle on the hero** — draw anywhere on the hero with a mouse or pen, then scroll: the ink
  stays put and the pen keeps writing. A *clear* button appears once you've doodled.
- **About & skills** — bio and skill chips.
- **Process** — Discover → Architect → Build → Launch, each with its own hand-drawn icon.
- **Work** — eleven projects drawn from every repository on GitHub that has something to show,
  grouped into **Medical projects** (Surgery Phase Recognizer, COVID-19 CT Scan Classifier),
  **Cybersecurity projects** (Ransomware SOC Lab, Real-Time Threat Detection), **AI projects**
  (QADAM Hub, Smart Municipal Triage, Neev) and **Web & creative projects** (Cue, The Ink
  Portfolio, GitHub Profile, and the published novel *The One Who Saw the Deep*). Each card carries
  a custom SVG visual built for the project rather than a stock screenshot, stack tags and
  repo / live links.
- **Credentials** — education timeline (Astana IT University, Matsuo-Iwasawa Laboratory at the
  University of Tokyo, Vijaybhoomi University, CBSE) and certifications with verification links
  (NASA Open Science 101, Red Hat RH124, Cisco Junior Cybersecurity Analyst, IBM ML & AI, and more).
- **Contact** — email button, click-to-copy address, GitHub link and a wax seal that stamps itself
  as you arrive.
- **Rewind** — scroll up and the pen unwinds its strokes; scroll down again and it writes forward.
- **Reduced motion** — `prefers-reduced-motion` is respected: animations collapse to their finished
  state and content is readable immediately.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4 + hand-written CSS in `app/globals.css` |
| Primitives | Base UI, `lucide-react`, `class-variance-authority`, `tailwind-merge` |
| Type | Instrument Serif (display), Caveat (handwriting), DM Sans & Satoshi (body) via `next/font` and Fontshare |
| Analytics | `@vercel/analytics` (production only) |

There is no backend and no database — it's a fully static, client-animated site and content lives
in a single typed data file.

## Getting started

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
```

No environment variables are needed for the site to run. Vercel Analytics activates automatically
when deployed on Vercel in production.

## Project structure

```
app/
  layout.tsx               fonts, SEO metadata, viewport, icons
  page.tsx                 renders <InkPortfolio />
  globals.css              design tokens + all ink/pen/paper styles
components/portfolio/
  InkPortfolio.tsx         the ink engine: scroll choreography, pen, ink bottle, doodles
  Hero.tsx                 greeting, hand-lettered logo canvas, headline, doodle hint
  Sections.tsx             About, Process, Work, Credentials, Contact, footer
  SiteNav.tsx              sticky navigation
  Handwritten.tsx          headings split per character so the pen can reveal them
  WorkVisual.tsx           bespoke animated SVG scene for each project
  Props.tsx                fountain pen, ink bottle, wax seal
  sequence.ts              schedules strokes, threads, writes and stamps along the page
lib/
  data.ts                  ALL content: bio, skills, process, projects, education, certs
  writing.ts               ink colours, Catmull-Rom smoothing, nib geometry, path helpers
  utils.ts                 className helper
```

## Editing the content

Almost everything you'd want to change lives in **`lib/data.ts`**:

- `ME` — name, role, headline, bio, email and GitHub link.
- `SKILLS` and `STEPS` — the chips and the four process cards.
- `WORK_CATEGORIES` and `WORK` — the work groups (Medical, Cybersecurity, AI, Web & creative) and
  the projects inside them (name, one-liner, links, stack tags, category, palette, visual motif).
  `WORK_GROUPS` is derived from the two and is what the Work section renders.
- `EDUCATION` and `CERTIFICATIONS` — credential timeline and certificates, including
  `verify` URLs for the "verify" buttons.

Matching SVG visuals for projects live in `components/portfolio/WorkVisual.tsx`.

## How the ink works

- `components/portfolio/InkPortfolio.tsx` is the single controller. It measures the page, reads a
  `requestAnimationFrame` loop driven by scroll position, and advances a timeline of strokes, pen
  movements, letter writes and stamps defined in `sequence.ts`.
- `lib/writing.ts` turns point lists into smooth calligraphic paths (Catmull-Rom splines), builds
  nib-shaped stroke bodies for the hero canvas, and holds the four ink colours.
- Headings written with `<Handwritten>` render each character in its own span; the engine ticks
  them visible as the pen passes. Screen readers get the full text once via an `sr-only` span.
- Everything runs on the client — no raster images or third-party media, just fonts and hand-written
  SVG/canvas code.

## Accessibility

- Skip link, landmark elements, labelled sections and `aria-live` announcements for the ink colour.
- Decorative SVGs and canvases are hidden from assistive tech; meaningful canvases carry
  `role="img"` with a label.
- Full keyboard support for navigation and the ink bottle; focus styles are visible.
- Motion is driven by `prefers-reduced-motion` — reduced users see the finished page without the
  pen animation.
- Baseline security headers (`nosniff`, referrer policy, HSTS, permissions policy) are set in
  `next.config.mjs`.

## Deployment

The site deploys to [Vercel](https://vercel.com/new) with zero configuration — import the repo,
keep the defaults (`pnpm` is detected via `packageManager`), and ship. Any static host that runs
Next.js works just as well.
