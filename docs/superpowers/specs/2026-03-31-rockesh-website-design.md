# Rockesh.com Website Design Spec

## Overview

Production website for Rockesh, a residential development company. Converting a Google Sites (Stitch) export into a modern Next.js application with bold editorial GSAP animations.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v3
- **Animations:** GSAP 3 (ScrollTrigger, SplitText)
- **Fonts:** Newsreader (serif headlines), Inter (sans-serif body/labels)
- **Icons:** Material Symbols Outlined
- **Deployment:** Vercel
- **Language:** TypeScript

## Pages

5 pages total:
1. **Home** (`/`) — Hero, Core Services, Selected Portfolio, Philosophy, CTA
2. **What We Do** (`/what-we-do`) — Capabilities hero, Development, Acquisition, Process Timeline, Execution, CTA
3. **Projects** (`/projects`) — Hero, Featured Malibu full-screen, Project Grid, Archives Timeline
4. **Why** (`/why`) — Problem statement hero, Full-bleed image, Structural Weaknesses, Monolith Philosophy, Zero Drift Execution, CTA
5. **Contact** (`/contact`) — Hero, Studio info + Inquiry form split layout, Closing quote

## Project Structure

```
E:/rockesh.com/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (fonts, nav, footer, metadata)
│   │   ├── page.tsx            # Home
│   │   ├── what-we-do/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── why/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Fixed top nav (shared)
│   │   │   └── Footer.tsx      # Shared footer
│   │   ├── ui/
│   │   │   ├── Button.tsx      # Primary/Secondary/Tertiary variants
│   │   │   ├── SectionLabel.tsx # Uppercase tracking-widest labels
│   │   │   └── Divider.tsx     # Tonal dividers
│   │   └── animations/
│   │       ├── TextReveal.tsx   # GSAP text split/reveal
│   │       ├── ParallaxImage.tsx # Scroll-driven parallax
│   │       ├── StaggerChildren.tsx # Staggered entrance wrapper
│   │       └── ScrollTrigger.tsx   # Generic scroll-trigger wrapper
│   ├── lib/
│   │   └── gsap.ts             # GSAP registration (ScrollTrigger, SplitText)
│   └── styles/
│       └── globals.css         # Tailwind directives + custom base styles
├── public/
│   └── images/
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Design System

### Colors (from export Tailwind config)

| Token | Hex | Usage |
|---|---|---|
| `surface` | `#fafaf3` | Page background |
| `surface-container-low` | `#f4f4ed` | Secondary sections, footer |
| `surface-container` | `#eeeee7` | Interactive groupings |
| `surface-container-high` | `#e8e9e2` | Elevated surfaces |
| `surface-container-highest` | `#e3e3dc` | Prominent callouts |
| `primary` | `#040505` | Headlines, CTAs, ink black |
| `primary-container` | `#1e1e1e` | Dark UI elements |
| `secondary` | `#586059` | Supporting text, muted sage |
| `tertiary` | `#000606` | Dark section backgrounds |
| `on-primary` | `#ffffff` | Text on dark backgrounds |
| `on-surface` | `#1a1c18` | Body text |
| `on-surface-variant` | `#444748` | Secondary body text |
| `outline` | `#747878` | Input borders |
| `outline-variant` | `#c4c7c7` | Ghost borders (at 15-20% opacity) |
| `error` | `#ba1a1a` | Form validation |

### Typography

- **Headlines (Newsreader):** Serif, used for all h1/h2/h3 display text. Sizes range from 2xl to 12rem.
- **Body (Inter):** Sans-serif, used for paragraphs, navigation, labels. Weights 300-700.
- **Labels (Inter):** 0.75rem, uppercase, tracking-widest. Used for section labels, nav items, metadata.
- **Scale strategy:** Extreme contrast between massive headlines and tiny technical labels.

### Core Design Rules

1. **Zero border-radius** — all buttons, images, inputs, cards have sharp 0px corners
2. **No drop shadows** — depth via tonal background color shifts only
3. **Ghost borders** — `outline-variant` at 15-20% opacity where containment is needed
4. **Grayscale images** — images default to grayscale, removing on hover/scroll
5. **1px architectural dividers** — used sparingly as structural guides
6. **No pure black (#000)** — use `primary` (#040505) for deep contrast
7. **Generous whitespace** — large spacing tokens (py-28, py-32, py-40) between sections

## GSAP Animations

All animations use bold, editorial style (not subtle fades).

| Animation | Component | Where Used |
|---|---|---|
| Split text reveal (chars/lines) | `TextReveal.tsx` | Hero headlines on every page |
| Staggered fade-up | `StaggerChildren.tsx` | Service cards, grid items, archive rows |
| Parallax scroll | `ParallaxImage.tsx` | Hero backgrounds, philosophy section |
| Scale + grayscale removal | `ScrollTrigger.tsx` | Project images on scroll into view |
| Clip-path reveal | `ScrollTrigger.tsx` | Full-bleed image sections |
| Smooth nav underline | `Navbar.tsx` | Active link transitions |
| Form field line draw | Contact page | Input focus animations |
| Horizontal counter-scroll | Home page | Stats in philosophy section |

### Animation principles:
- Easing: `cubic-bezier(0.2, 0, 0, 1)` — cinematic, sophisticated
- Duration: 300ms+ for transitions, 0.8-1.2s for scroll reveals
- ScrollTrigger: `start: "top 80%"` for most elements
- Stagger: 0.1-0.15s between children

## Page Content Detail

### Home

1. **Hero** — min-h-screen, bg image at 20% opacity + grayscale, 12-col grid. Left 9 cols: massive Newsreader headline. Right 3 cols: description paragraph + "VIEW PERFORMANCE" CTA.
2. **Core Services** — section label + tagline, 3-col grid with Material icons (account_balance, architecture, gavel). Ghost-border grid dividers.
3. **Selected Portfolio** — 4 project cards in staggered 2-col masonry (Malibu, Hidden Hills offset down, Chelsea offset up, Aspen). Aspect-[4/5], gradient overlays, large project names.
4. **Philosophy** — full-width dark (#000606) section. Left: "Discipline is our primary material." Right: italic quote + stats grid (99.4% Budget Precision, 12+ Global Awards).
5. **CTA** — "Ready for Execution." centered 8rem headline. 3-col info grid (Communication, Headquarters, CTA button).

### What We Do

1. **Hero** — "Precision in Execution." italic, label "Capabilities", supporting paragraph.
2. **Development** — 2-col split (image left, content right). Label "01 — Operations", icon list items.
3. **Acquisition** — Label "02 — Strategy", description, 3-image grid with hover overlays.
4. **Process Timeline** — "How We Build" centered title, 4-col horizontal steps with large numbers.
5. **Execution** — Dark (#000606) section. Label "03 — Delivery", 2x2 card grid.
6. **CTA** — "Ready to Build?" italic, dual buttons.

### Projects

1. **Hero** — "Architectural Integrity." 9rem headline, right-side description.
2. **Featured Malibu** — full-screen image, grayscale-to-color on hover, overlay with "MALIBU" in 12rem, specs panel.
3. **Project Grid** — asymmetric 12-col grid: Hidden Hills (8-col wide), Bel Air (4-col tall, offset), inline CTA row, Trousdale (5-col square), Palisades (6-col tall, negative margin).
4. **Archives** — "Archives 2020-2024" header. 12-col table rows with year, project name (slide on hover), type, location.

### Why

1. **Hero** — "Development is a fractured process." italic, supporting paragraph.
2. **Full-bleed image** — 21:9 aspect ratio, grayscale, scale on hover.
3. **Structural Weaknesses** — 3-col grid: Financial Erosion, Chronology Drift, Diluted Vision. Numbered labels.
4. **Monolith Philosophy** — dark (#040505) full-width section, large italic Newsreader quote.
5. **Zero Drift Execution** — 3 timeline rows (01 Blueprint Hardening, 02 Material Chain, 03 Precision Handover). Hover bg change.
6. **CTA** — "Experience the certainty of precision." italic, button.

### Contact

1. **Hero** — "Let's discuss your vision for precision." 5rem headline, right description.
2. **Split layout** — Left 4-col: studio address, grayscale map image, phone, email. Right 8-col: form with ghost-border grid (Full Name, Email, Project Type select, Timeline select, Project Brief textarea, Submit button).
3. **Closing quote** — "Execution is the only measure of intent." 7rem italic, bordered section.

## Shared Components

### Navbar
- Fixed top, z-50, `#fafaf3` background with bottom border at 10% opacity
- Logo: "ROCKESH" in Newsreader bold, tracking-tighter
- Links: 0.75rem uppercase Inter, active state = bottom border
- CTA button: "GET IN TOUCH" primary bg
- Mobile: hamburger menu (hidden md:flex for links)
- Max-width 1440px centered

### Footer
- `#f4f4ed` background, border-top
- 4-col grid: brand + tagline, navigation links, legal links, newsletter input
- All links: 0.75rem uppercase Inter tracking-widest
- Copyright: "2024 ROCKESH. ALL RIGHTS RESERVED."

## SEO

- Per-page metadata via Next.js Metadata API (title, description, openGraph)
- Semantic HTML (section, nav, header, footer, main, address)
- next/image for optimized image loading (with remote patterns for lh3.googleusercontent.com)
- Proper heading hierarchy per page

## Contact Form

- Frontend-only for now (no submission endpoint)
- Fields: Full Name, Email, Project Type (select), Estimated Timeline (select), Project Brief (textarea)
- Validation: basic HTML5 required attributes
- "Confidential Submission" badge with verified_user icon
- Will be connected to a backend later

## Deployment

- Vercel (zero-config for Next.js)
- Static generation where possible (all pages are static content)
- Remote image domains configured in next.config.ts
