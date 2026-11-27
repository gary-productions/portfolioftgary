# Om Pawar — Digital Studio Portfolio

A premium monochrome portfolio built with Next.js 14, TypeScript, Three.js, and Tailwind CSS. Designed to Awwwards-level craft standards with a black/white/silver/chrome visual identity.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (hot reload, http://localhost:3000)
npm run dev

# Production build (verify zero errors before deploying)
npm run build

# Start production server (requires build first)
npx next start -p 3000
```

**Requirements:** Node.js 20+ (tested on 24.19.0), npm 10+

---

## Architecture Overview

```
portfolio/
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── page.tsx          # Home page (all sections composed here)
│   │   ├── layout.tsx        # Root layout: fonts, metadata, JSON-LD schema
│   │   ├── design-system/    # Internal token/primitive preview (not indexed)
│   │   ├── projects/[slug]/  # Dynamic case-study page (SSG)
│   │   ├── not-found.tsx     # 404 in studio language
│   │   ├── sitemap.ts        # Dynamic sitemap
│   │   ├── robots.ts         # robots.txt (disallows /design-system)
│   │   └── manifest.ts       # PWA web manifest
│   ├── content/              # ALL COPY LIVES HERE — touch these to edit text
│   │   ├── site-config.ts    # Name, title, tagline, socials, location, domain
│   │   ├── capabilities.ts   # Skills/capabilities grouped by area
│   │   ├── projects.ts       # Project case studies
│   │   ├── approach.ts       # Engineering principles manifesto
│   │   ├── journey.ts        # Timeline: education, roles, milestones
│   │   └── identity.ts       # CODE / LIFT / DOMINATE identity content
│   ├── sections/             # Full-page section components
│   │   ├── HeroSection.tsx
│   │   ├── CapabilitiesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ApproachSection.tsx
│   │   ├── JourneySection.tsx
│   │   ├── IdentitySection.tsx
│   │   └── ContactSection.tsx
│   ├── components/
│   │   ├── 3d/               # Three.js / React Three Fiber king model
│   │   │   ├── KingModel.tsx         # Loads GLB or falls back to procedural
│   │   │   ├── KingScene.tsx         # R3F canvas, lighting, camera setup
│   │   │   └── ProceduralKing.tsx    # Premium procedural fallback
│   │   ├── ui/               # Design system primitives
│   │   │   ├── Container.tsx
│   │   │   ├── Section.tsx
│   │   │   ├── Heading.tsx
│   │   │   ├── Eyebrow.tsx
│   │   │   ├── Button.tsx
│   │   │   └── KingScrollBridge.tsx  # King Callback #2: scroll bridge watermark
│   │   ├── navigation/       # StudioHeader + mobile drawer
│   │   └── footer/           # StudioFooter with king seal
│   ├── lib/                  # Utilities (cn class-merge, etc.)
│   └── styles/
│       └── globals.css       # Tailwind base + custom CSS layers
├── public/
│   ├── assets/
│   │   ├── models/           # Drop king.glb here to activate 3D model (see below)
│   │   ├── images/           # Fallback king image
│   │   └── fonts/            # Self-hosted: Syne, Inter, JetBrains Mono
│   └── icon.svg              # Favicon (king monogram)
├── .planning/                # Phase planning artifacts (not shipped)
├── scripts/                  # Audit scripts (visual-audit.mjs, performance-audit.mjs)
├── tailwind.config.ts        # Design tokens: all monochrome palette + type scale
└── tsconfig.json             # Strict mode + path aliases (@/ → src/)
```

---

## How to Edit Content

**All copy is in `src/content/`. Components contain no hardcoded text.**

| File | What it controls |
|------|-----------------|
| `site-config.ts` | Your name, tagline, email, socials URLs, domain, location |
| `capabilities.ts` | Your skill groups and individual capabilities |
| `projects.ts` | Project entries: title, role, stack, problem, approach, outcome |
| `approach.ts` | Engineering principles (the manifesto section) |
| `journey.ts` | Timeline entries: education, jobs, milestones |
| `identity.ts` | CODE / LIFT / DOMINATE section copy |

### Editing a project

Open `src/content/projects.ts` and add an entry to the `projects` array:

```ts
{
  slug: "my-project",          // used in URL: /projects/my-project
  title: "Project Title",
  year: "2024",
  role: "Full-Stack Engineer",
  stack: ["Next.js", "Postgres", "OpenAI"],
  status: "shipped",           // "shipped" | "in-progress" | "concept"
  featured: true,              // appears as hero entry in ProjectsSection
  excerpt: "One-sentence summary.",
  problem: "What problem did this solve?",
  approach: "How did you approach it?",
  outcome: "What was the result?",
  links: {
    live: "https://example.com",   // omit if not live
    github: "https://github.com/om-pawar/project",
  },
  tags: ["AI", "Full-Stack"],
}
```

The entry automatically appears on the home page **and** generates a static case-study page at `/projects/my-project`. No other files need changing.

---

## How to Swap the 3D King Model

The 3D king uses a replaceable asset pipeline:

1. **Obtain a GLB model** — polished silver/chrome chess king, PBR maps, Draco-compressed, target ≤2MB, Y-up orientation, centered at world origin.

2. **Drop it here:** `public/assets/models/king.glb`

3. **Activate it** — open `src/components/3d/KingModel.tsx` and set:
   ```ts
   const hasExternalModel = true; // line ~8
   ```

4. **Run `npm run build`** to verify. The `KingScene` applies your material overrides (metallic silver PBR) on top of the loaded model.

See `public/assets/models/README.md` for the full GLB specification (polygon budget, compression, UV requirements, scale conventions).

---

## Fonts

Three self-hosted typefaces (no Google Fonts runtime requests):

| Role | Family | Usage |
|------|--------|-------|
| Display / Editorial | **Syne** | Section headings, hero title |
| Body / UI | **Inter** | Body copy, navigation, labels |
| Technical / Mono | **JetBrains Mono** | Code, index numbers, metadata |

Font files are in `public/assets/fonts/`. Loaded via `next/font/local` in `src/app/layout.tsx`.

---

## Design System

Visit `/design-system` locally to preview all design tokens and primitives. This route is excluded from the production sitemap and disallowed in `robots.txt`.

Design tokens are defined in `tailwind.config.ts`:

```
color-obsidian:        #080808  — deepest background
color-carbon:          #171717  — card/section surface
color-graphite:        #242424  — elevated surface
color-silver-metallic: #C0C0C0  — primary silver accent
color-silver-light:    #D8D8D8  — lighter silver for text
color-muted:           #858585  — secondary / metadata text
color-white:           #FFFFFF  — primary text
```

---

## Deployment

**Recommended: Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

Before deploying:
1. Update `metadataBase` in `src/app/layout.tsx` to your real domain.
2. Update `site-config.ts` with your real email, socials URLs, and domain.
3. Add a contact form backend (see Contact Form section below).
4. Run `npm run build` locally — confirm exit code 0 and no warnings.

**Alternative:** Netlify, Railway, Render — all support Next.js SSG with no config changes.

---

## Contact Form

The contact form ships with client-side validation and honeypot spam protection. **It currently has no backend** — submissions are simulated with a `setTimeout` and do not send real email.

Before launch, wire up one of:
- **[Resend](https://resend.com)** — recommended (developer-first, free tier)
- **[Formspree](https://formspree.io)** — no-code, instant
- **[EmailJS](https://emailjs.com)** — client-side, no server needed

A direct email fallback is displayed in the contact section so visitors can always reach you even without the form backend.

---

## Environment Variables

No environment variables are required to run or build this project in its current state.

If you add analytics or a contact form backend, add a `.env.local` file:

```env
# Example — only needed if you add these integrations
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
RESEND_API_KEY=re_xxxxxxxxxxxx
```

---

## 3D King Strategy — Callback Map

The chess king appears at 4 intentional touchpoints:

| # | Location | Treatment |
|---|----------|-----------|
| 1 | **Hero** | Full interactive WebGL — polished chrome king, rotating, rim-lit on black |
| 2 | **Scroll Bridge** | Atmospheric watermark king outline fading from hero into Capabilities |
| 3 | **Approach Section** | ♚ chess symbol badge anchoring the Strategy Principle header |
| 4 | **Footer** | King seal closing the copyright line |

---

## Slogan — Restraint Rules

`CODE. LIFT. DOMINATE.` appears in:
- Hero section (bottom-left metadata bar)
- Identity section (climax column spread)

Deliberately **excluded** from: navigation, Capabilities, Projects, Approach, Contact form headers, footer.

---

## Content Placeholders

All unverified or missing content is marked `[TODO: verified content needed]`. Before launch, search the `src/content/` directory for `TODO` and supply real, verified information:

```bash
# Find all placeholders
grep -r "TODO" src/content/
```

Key items requiring your input before launch:
- `site-config.ts` → real GitHub and LinkedIn URLs (currently `"#"`)
- `journey.ts` → verify college name, years, internship details
- `projects.ts` → add real project screenshots or confirm placeholder frames
- `layout.tsx` → confirm `https://ompawar.studio` as your production domain
- Contact form → wire up a real backend provider

---

## Scripts

```bash
# Run visual audit (Puppeteer — captures screenshots at 3 breakpoints)
node scripts/visual-audit.mjs

# Run performance audit
node scripts/performance-audit.mjs
```

Requires production server running on `localhost:3000` (`npx next start -p 3000`).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode) |
| 3D | Three.js + React Three Fiber + Drei |
| Styling | Tailwind CSS 3.4 |
| Fonts | Syne, Inter, JetBrains Mono (self-hosted) |
| Icons | Lucide React |
| Animation | CSS transitions + Tailwind motion tokens |
| Linting | ESLint (Next.js config) |
| Node | 24.19.0 / npm 11.17.0 |

---

*Om Pawar Digital Studio — built with precision, shipped with intent.*
