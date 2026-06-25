# Nguyen Duc Chien — Developer Portfolio

A premium, production-ready personal portfolio for **Nguyen Duc Chien**, Frontend Developer.
Built to feel like a product landing page — fast, accessible, and animated with intent.

Every piece of content is drawn from the real CV (`/public/Nguyen-Duc-Chien-CV.pdf`) and
rewritten for a recruiter audience. Nothing is fabricated; testimonials are clearly labelled as
illustrative placeholders.

![Hero](public/profile.jpg)

---

## ✨ Highlights

- **Custom GPU particle field** — a hand-written GLSL shader (not a library preset) that ripples
  toward the cursor, with mobile and reduced-motion fallbacks.
- **Real case studies** — every project opens into a full problem → research → design →
  architecture → process → decisions → impact write-up.
- **Motion with purpose** — GSAP ScrollTrigger timeline, Framer Motion reveals, magnetic buttons,
  a custom cursor, Lenis smooth scroll, and seamless marquees — all disabled for users who prefer
  reduced motion.
- **Engineered for recruiters** — server-rendered content, semantic HTML, keyboard support,
  JSON-LD structured data, OpenGraph/Twitter cards, sitemap and robots.
- **Performance-first** — Three.js is lazy-loaded in a separate chunk, DPR is clamped, and the
  homepage ships ~229 kB First Load JS.

---

## 🧱 Tech Stack

| Area            | Tools                                                            |
| --------------- | --------------------------------------------------------------- |
| Framework       | Next.js 15 (App Router), React 19, TypeScript                   |
| Styling         | Tailwind CSS 3.4, CSS variables (light theme design tokens)     |
| Animation       | Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll        |
| 3D              | Three.js, React Three Fiber, custom GLSL shaders                |
| Icons           | lucide-react                                                    |
| Fonts           | Inter, Space Grotesk, JetBrains Mono (via `next/font`)          |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.18+** (developed on Node 26)
- npm (or pnpm/yarn/bun — adjust commands accordingly)

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm run start

# Quality checks
npm run lint        # ESLint (next/core-web-vitals)
npm run typecheck   # tsc --noEmit
```

---

## 📂 Project Structure

```
.
├─ public/
│  ├─ profile.jpg                 # Portrait used in the About section
│  └─ Nguyen-Duc-Chien-CV.pdf     # Downloadable résumé
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # Fonts, metadata, JSON-LD, providers
│  │  ├─ page.tsx                 # Section composition
│  │  ├─ globals.css              # Design tokens + base styles
│  │  ├─ opengraph-image.tsx      # Dynamic social card (next/og)
│  │  ├─ sitemap.ts / robots.ts   # SEO
│  ├─ components/
│  │  ├─ layout/                  # Navbar, Footer
│  │  ├─ providers/               # Lenis SmoothScroll
│  │  ├─ sections/                # Hero, About, Skills, Experience, Projects, …
│  │  │  └─ projects/             # ProjectCard, CaseStudyModal
│  │  ├─ three/                   # HeroCanvas, HeroScene, ParticleField (R3F)
│  │  └─ ui/                      # Button, Badge, Cursor, Magnetic, Reveal, …
│  └─ lib/
│     ├─ data.ts                  # ⭐ Single source of truth for all content
│     ├─ hooks.ts                 # media-query / reduced-motion / scroll hooks
│     └─ utils.ts                 # cn() class merger
├─ tailwind.config.ts
└─ next.config.mjs
```

---

## ✏️ Editing Content

All copy lives in **`src/lib/data.ts`** — there is no CMS and no hard-coded text in components.
Update one object and it propagates everywhere:

- `profile` — name, role, contact links, CV path. **Add your `linkedin` URL here** to surface it
  across the site (it's intentionally left blank because it wasn't in the CV).
- `about`, `skillCategories`, `timeline`, `projects`, `techStack`, `achievements`, `testimonials`.

To replace the résumé, drop a new PDF in `public/` and point `profile.cvPath` at it.
To replace the portrait, swap `public/profile.jpg`.

> **Testimonials** are illustrative placeholders, clearly labelled in the UI. Replace them with
> real references in `testimonials` when available.

---

## ♿ Accessibility & Performance Notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`), a skip-to-content link, and ARIA labels.
- Full keyboard navigation with visible focus rings.
- Every animation (cursor, magnetic buttons, marquees, GSAP scrub, particle field) is **disabled
  when `prefers-reduced-motion: reduce`** is set.
- The 3D scene is dynamically imported (`ssr: false`), drops point density on touch devices, and
  falls back to a static gradient on low-power / reduced-motion contexts.

---

## 🌐 Deploy

Optimised for **Vercel** (zero config):

```bash
vercel
```

Or any Node host that supports Next.js 15. Update the canonical `siteUrl` in
`src/app/layout.tsx`, `sitemap.ts`, and `robots.ts` to your production domain.

---

## 📫 Contact

- **Email** — Ndcproduction123@gmail.com
- **GitHub** — [@Ndchien2004](https://github.com/Ndchien2004)
- **Location** — Hanoi, Vietnam

---

Built with Next.js, Three.js & Tailwind CSS.
