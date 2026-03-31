# Rockesh.com Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 5-page production Next.js website for Rockesh residential development company with bold GSAP animations.

**Architecture:** Next.js 15 App Router with shared layout (Navbar + Footer), reusable GSAP animation components ("use client"), and static page content rendered as server components. All styling via Tailwind v3 with the exported design system colors.

**Tech Stack:** Next.js 15, Tailwind CSS v3, GSAP 3 + ScrollTrigger, TypeScript, Vercel

**Spec:** `docs/superpowers/specs/2026-03-31-rockesh-website-design.md`

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, Navbar, Footer, metadata
│   ├── page.tsx                # Home page
│   ├── what-we-do/page.tsx     # What We Do page
│   ├── projects/page.tsx       # Projects page
│   ├── why/page.tsx            # Why page
│   └── contact/page.tsx        # Contact page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed nav with mobile menu
│   │   └── Footer.tsx          # Shared footer
│   ├── ui/
│   │   └── SectionLabel.tsx    # Uppercase tracking label
│   └── animations/
│       ├── GSAPProvider.tsx     # GSAP plugin registration
│       ├── TextReveal.tsx      # Split text line-by-line reveal
│       ├── FadeIn.tsx          # Fade + translate on scroll
│       └── ParallaxImage.tsx   # Parallax scroll image
├── lib/
│   └── metadata.ts            # Per-page SEO metadata
└── styles/
    └── globals.css             # Tailwind + base styles
```

---

### Task 1: Project Scaffolding & Configuration

**Files:**
- Create: `E:/rockesh.com/package.json` (via create-next-app)
- Create: `E:/rockesh.com/tailwind.config.ts`
- Create: `E:/rockesh.com/src/styles/globals.css`
- Create: `E:/rockesh.com/next.config.ts`

- [ ] **Step 1: Scaffold Next.js project**

```bash
cd /e/rockesh.com
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Select defaults when prompted. This creates the base Next.js 15 project with Tailwind and App Router.

- [ ] **Step 2: Install GSAP**

```bash
cd /e/rockesh.com
npm install gsap
```

- [ ] **Step 3: Configure Tailwind with full design system**

Replace `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#fafaf3",
          bright: "#fafaf3",
          dim: "#dadad4",
          tint: "#5f5e5e",
          variant: "#e3e3dc",
          "container-lowest": "#ffffff",
          "container-low": "#f4f4ed",
          container: "#eeeee7",
          "container-high": "#e8e9e2",
          "container-highest": "#e3e3dc",
        },
        primary: {
          DEFAULT: "#040505",
          container: "#1e1e1e",
          fixed: "#e5e2e1",
          "fixed-dim": "#c8c6c5",
        },
        secondary: {
          DEFAULT: "#586059",
          container: "#dde5db",
          fixed: "#dde5db",
          "fixed-dim": "#c1c9c0",
        },
        tertiary: {
          DEFAULT: "#000606",
          container: "#122120",
          fixed: "#d5e6e3",
          "fixed-dim": "#b9cac8",
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#878585",
          fixed: "#1b1b1c",
          "fixed-variant": "#474746",
        },
        "on-secondary": {
          DEFAULT: "#ffffff",
          container: "#5e665f",
          fixed: "#161d18",
          "fixed-variant": "#414942",
        },
        "on-tertiary": {
          DEFAULT: "#ffffff",
          container: "#798987",
          fixed: "#101e1d",
          "fixed-variant": "#3b4a48",
        },
        "on-surface": {
          DEFAULT: "#1a1c18",
          variant: "#444748",
        },
        "on-background": "#1a1c18",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        outline: {
          DEFAULT: "#747878",
          variant: "#c4c7c7",
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
        },
        "inverse-surface": "#2f312d",
        "inverse-primary": "#c8c6c5",
        "inverse-on-surface": "#f1f1ea",
        background: "#fafaf3",
      },
      fontFamily: {
        headline: ["var(--font-newsreader)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Set up global styles**

Replace `src/styles/globals.css` (or `src/app/globals.css` — move it to `src/styles/` and update the import in layout.tsx):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-surface text-on-surface font-body antialiased;
  }

  ::selection {
    @apply bg-primary text-surface;
  }

  h1, h2, h3 {
    @apply font-headline;
  }

  input, select, textarea {
    border-radius: 0 !important;
  }
}

@layer components {
  .material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
  }

  .label-text {
    @apply text-[0.75rem] font-medium tracking-[0.2em] uppercase font-body;
  }

  .ghost-border {
    border: 1px solid rgba(196, 199, 199, 0.2);
  }
}
```

- [ ] **Step 5: Configure next.config.ts for remote images**

Replace `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/aida-public/**",
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 6: Verify build**

```bash
cd /e/rockesh.com && npm run build
```

Expected: Build succeeds.

- [ ] **Step 7: Commit**

```bash
cd /e/rockesh.com
git add -A
git commit -m "chore: scaffold Next.js 15 project with Tailwind and GSAP"
```

---

### Task 2: GSAP Animation Components

**Files:**
- Create: `src/components/animations/GSAPProvider.tsx`
- Create: `src/components/animations/TextReveal.tsx`
- Create: `src/components/animations/FadeIn.tsx`
- Create: `src/components/animations/ParallaxImage.tsx`

- [ ] **Step 1: Create GSAPProvider**

This registers GSAP plugins once and wraps the app.

```tsx
// src/components/animations/GSAPProvider.tsx
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <>{children}</>;
}
```

- [ ] **Step 2: Create TextReveal component**

Splits text into lines and reveals them with a clip-path + y-translate animation. Bold editorial style.

```tsx
// src/components/animations/TextReveal.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  duration?: number;
  stagger?: number;
  trigger?: boolean; // true = scroll-triggered, false = plays on mount
}

export default function TextReveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  duration = 1.2,
  stagger = 0.08,
  trigger = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Wrap each line-child in an overflow-hidden container
    const lines = el.querySelectorAll(".reveal-line");
    if (lines.length === 0) {
      // If no .reveal-line children, animate the container itself
      gsap.set(el, { y: 60, opacity: 0 });
      const anim = gsap.to(el, {
        y: 0,
        opacity: 1,
        duration,
        delay,
        ease: "power4.out",
        scrollTrigger: trigger
          ? { trigger: el, start: "top 85%", once: true }
          : undefined,
      });
      return () => { anim.kill(); };
    }

    gsap.set(lines, { y: "100%", opacity: 0 });

    const anim = gsap.to(lines, {
      y: "0%",
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: "power4.out",
      scrollTrigger: trigger
        ? { trigger: el, start: "top 85%", once: true }
        : undefined,
    });

    return () => { anim.kill(); };
  }, [delay, duration, stagger, trigger]);

  return (
    <Tag ref={containerRef as React.Ref<any>} className={className}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 3: Create FadeIn component**

General-purpose fade + translate on scroll. Supports staggered children.

```tsx
// src/components/animations/FadeIn.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  as?: keyof JSX.IntrinsicElements;
}

export default function FadeIn({
  children,
  className = "",
  direction = "up",
  distance = 60,
  duration = 1,
  delay = 0,
  stagger = 0,
  as: Tag = "div",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const axis = direction === "up" || direction === "down" ? "y" : "x";
    const value = direction === "up" || direction === "left" ? distance : -distance;

    const targets = stagger > 0 ? el.children : el;

    gsap.set(targets, { [axis]: value, opacity: 0 });

    const anim = gsap.to(targets, {
      [axis]: 0,
      opacity: 1,
      duration,
      delay,
      stagger: stagger > 0 ? stagger : undefined,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });

    return () => { anim.kill(); };
  }, [direction, distance, duration, delay, stagger]);

  return (
    <Tag ref={ref as React.Ref<any>} className={className}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 4: Create ParallaxImage component**

Scroll-driven parallax effect on images.

```tsx
// src/components/animations/ParallaxImage.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number; // parallax intensity, default 0.3
  grayscale?: boolean;
}

export default function ParallaxImage({
  src,
  alt,
  className = "",
  containerClassName = "",
  speed = 0.3,
  grayscale = true,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const distance = container.offsetHeight * speed;

    gsap.set(image, { y: -distance, scale: 1.2 });

    const anim = gsap.to(image, {
      y: distance,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => { anim.kill(); };
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${containerClassName}`}>
      <div ref={imageRef} className="w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${grayscale ? "grayscale hover:grayscale-0 transition-all duration-1000" : ""} ${className}`}
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Verify build**

```bash
cd /e/rockesh.com && npm run build
```

- [ ] **Step 6: Commit**

```bash
cd /e/rockesh.com
git add src/components/animations/
git commit -m "feat: add GSAP animation components (TextReveal, FadeIn, ParallaxImage)"
```

---

### Task 3: Shared UI & Layout Components

**Files:**
- Create: `src/components/ui/SectionLabel.tsx`
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/lib/metadata.ts`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create SectionLabel**

```tsx
// src/components/ui/SectionLabel.tsx
export default function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-[0.75rem] font-medium uppercase tracking-[0.3em] text-secondary font-body ${className}`}>
      {children}
    </span>
  );
}
```

- [ ] **Step 2: Create Navbar**

```tsx
// src/components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/projects", label: "Projects" },
  { href: "/why", label: "Why" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-primary/10">
      <div className="flex justify-between items-center w-full px-8 py-6 max-w-[1440px] mx-auto">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tighter text-primary font-headline"
        >
          ROCKESH
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[0.75rem] font-medium tracking-tight uppercase font-body transition-colors duration-300 ${
                  isActive
                    ? "text-primary border-b border-primary pb-1"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="hidden md:block bg-primary text-on-primary px-8 py-3 text-[0.75rem] font-medium tracking-widest uppercase hover:opacity-90 transition-opacity"
        >
          GET IN TOUCH
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-primary/10 px-8 py-8 space-y-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-[0.75rem] font-medium tracking-tight uppercase font-body ${
                  isActive ? "text-primary" : "text-secondary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block bg-primary text-on-primary px-8 py-3 text-[0.75rem] font-medium tracking-widest uppercase text-center"
          >
            GET IN TOUCH
          </Link>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 3: Create Footer**

```tsx
// src/components/layout/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-primary/10 py-20 px-8">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <span className="text-3xl font-bold font-headline mb-8 block">ROCKESH</span>
          <p className="text-[0.75rem] uppercase font-body tracking-widest text-secondary">
            Mastery in Residential Development
          </p>
          <div className="text-[0.75rem] text-secondary font-body mt-12 uppercase tracking-widest">
            &copy; 2024 ROCKESH. ALL RIGHTS RESERVED.
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">
            Operations
          </h4>
          <Link href="/what-we-do" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">
            What We Do
          </Link>
          <Link href="/projects" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="/why" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">
            Why
          </Link>
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">
            Legal
          </h4>
          <span className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer">
            Technical Specifications
          </span>
          <span className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer">
            Privacy Policy
          </span>
          <Link href="/contact" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">
            Newsletter
          </h4>
          <div className="flex border-b border-primary/20 pb-2">
            <input
              className="bg-transparent border-none focus:ring-0 text-[0.75rem] font-body w-full p-0 placeholder:text-outline-variant"
              placeholder="EMAIL ADDRESS"
              type="email"
            />
            <button className="material-symbols-outlined text-primary" aria-label="Subscribe">
              arrow_forward
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Create metadata helper**

```tsx
// src/lib/metadata.ts
import type { Metadata } from "next";

const BASE_TITLE = "ROCKESH | Disciplined Residential Development";
const BASE_DESCRIPTION =
  "Rockesh handles acquisition, development, and project execution across high-value residential properties with discipline and precision.";

export function createMetadata(overrides: Partial<Metadata> = {}): Metadata {
  return {
    title: overrides.title ?? BASE_TITLE,
    description: overrides.description ?? BASE_DESCRIPTION,
    openGraph: {
      title: (overrides.title as string) ?? BASE_TITLE,
      description: (overrides.description as string) ?? BASE_DESCRIPTION,
      type: "website",
      ...(overrides.openGraph ?? {}),
    },
    ...overrides,
  };
}
```

- [ ] **Step 5: Update root layout**

Replace `src/app/layout.tsx`:

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GSAPProvider from "@/components/animations/GSAPProvider";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ROCKESH | Disciplined Residential Development",
  description:
    "Rockesh handles acquisition, development, and project execution across high-value residential properties with discipline and precision.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <GSAPProvider>
          <Navbar />
          <main className="pt-24">{children}</main>
          <Footer />
        </GSAPProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Verify build**

```bash
cd /e/rockesh.com && npm run build
```

- [ ] **Step 7: Commit**

```bash
cd /e/rockesh.com
git add src/components/ src/lib/ src/app/layout.tsx src/styles/
git commit -m "feat: add Navbar, Footer, SectionLabel, root layout with fonts"
```

---

### Task 4: Home Page

**Files:**
- Create: `src/app/page.tsx`

- [ ] **Step 1: Build the Home page**

This is the largest page with 5 sections: Hero, Core Services, Selected Portfolio, Philosophy, CTA.

```tsx
// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[921px] flex flex-col justify-end px-8 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-surface">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4AZatqShsBu-_Yv5YzEOjYUYWWakBaAlSF5Wci1B6bz3JV7cfNbiI_J2FFMto9dDe5E-jzwmg_-9BwSQF4B-4V6uswroMpE_tSM-rHAxdOt1fD5yBxICtyMh7RPhD27CfGMZhv81Tdjg2hBiOkW7-sng_xTS1gUbajRQ_J0_OA7CXF4ucq5HSzcgM_-4SMMyRAn-2MPGC3HSgsW-Ds1hlLMK51Vhy1WrXcRSluQs9_dLs0ycHoDDe4RsukD-gRJTEN_GAH1wMTQ8"
            alt="Monochrome architectural photograph of a luxury modern residential villa"
            fill
            sizes="100vw"
            className="object-cover opacity-20 grayscale"
            priority
          />
        </div>
        <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <TextReveal trigger={false}>
              <h1 className="text-[3.5rem] md:text-[6rem] font-headline leading-[0.9] tracking-tighter mb-8">
                <span className="reveal-line block overflow-hidden">We develop and execute</span>
                <span className="reveal-line block overflow-hidden">residential projects</span>
                <span className="reveal-line block overflow-hidden">with discipline.</span>
              </h1>
            </TextReveal>
          </div>
          <FadeIn className="lg:col-span-3 pb-4" delay={0.6}>
            <p className="text-secondary font-body leading-relaxed mb-8">
              Rockesh handles acquisition, development, and project execution
              across high-value residential properties. We keep budgets tight,
              timelines controlled, and every moving piece accounted for.
            </p>
            <Link
              href="/projects"
              className="block w-full py-4 bg-primary text-on-primary text-[0.75rem] font-medium tracking-widest uppercase text-center hover:bg-opacity-90 transition-all"
            >
              VIEW PERFORMANCE
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Divider */}
      <div className="px-8 max-w-[1440px] mx-auto">
        <div className="h-[1px] w-full bg-outline-variant/20" />
      </div>

      {/* Core Services */}
      <section className="py-32 px-8 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
          <FadeIn>
            <SectionLabel>Our Core Services</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-2xl md:text-4xl font-headline max-w-2xl leading-tight">
              A holistic approach to residential asset management, from
              identification to handover.
            </p>
          </FadeIn>
        </div>
        <FadeIn stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20 border border-outline-variant/20">
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">account_balance</span>
              <h3 className="text-xl font-headline mb-4">Acquisition</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Data-driven identification of undervalued residential assets. We
                execute with speed and financial surgicality.
              </p>
            </div>
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">architecture</span>
              <h3 className="text-xl font-headline mb-4">Development</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Architectural stewardship focused on maximizing spatial efficiency
                and aesthetic permanence without budget drift.
              </p>
            </div>
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">gavel</span>
              <h3 className="text-xl font-headline mb-4">Execution</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Rigorous project management that treats the construction phase as
                a sequence of high-precision events.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Selected Portfolio */}
      <section className="py-32 bg-surface-container-low">
        <div className="px-8 max-w-[1440px] mx-auto mb-20">
          <FadeIn>
            <SectionLabel className="mb-4 block">Selected Portfolio</SectionLabel>
            <div className="h-[1px] w-12 bg-primary" />
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 max-w-[1440px] mx-auto">
          {[
            {
              name: "MALIBU",
              label: "Estate Development",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOUqq4C_3CZeeGfXBUQq7lIpjPyTK91Ywm1pGc_t_QmPvbutear5jCY3_HVyfHCsCdrFP_665_HAVBVJOTw4y-FMN-aY1OCRlpyaWIX6j_90HeLEhuQSky2idr52RDbbU7SXT4ZoBMhQjPQ3C5nUo5ikyoWC9tc-uTCZ1mYLLLRky0Lft9-6zubGRtfsr8xP89kAv6l75ntvMjeNB66HYGN59LmHWrCU-Y98y9T3wFcu8SV6IJfAO9fnFxwVPL4UQPtBcgQXNCaak",
              alt: "Dramatic minimalist interior of a luxury residence",
              offset: "",
            },
            {
              name: "HIDDEN HILLS",
              label: "Residential Execution",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhcF-Y2yRv0mt1xfc10v_4a-1Pa4T0tHjUXpTrJ1PhcWBkAjGYVayJ4I1B9BlzZGsgwTlRd2FEO4D-Sz57lhk9oBGnyOxIOcIBz2dSbpAYDLCbxP-_5Ad-6bAQmzTc3mWxSIFCVs-m0nd0llsObKbSen5nMr0IYPjfo-x_Ayc2q_Gq1XJtzk3RkWyk9xvz3U6yd21_sEfRoDtDhDN0xReVQ3UfiskQa8pnnjdRv4b4ImyRwwLKli7ieEmaot4uMJrhmCm30X7VsPM",
              alt: "Exterior of a modern desert mansion",
              offset: "md:mt-24",
            },
            {
              name: "CHELSEA",
              label: "Urban Acquisition",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdAsBhVajB8HUQXUvtJT-AXU-vOiz92kgQI3PnPAFRt38-e9yDh24xkm96my-HwjZqbOiv2Nko3LMaJdtYAM5lcv1xLG9_xV58cc2bZIaKAVdaxjrUMdjaUwI27_4qD46o1CcBIRDBUPZbJ1kvO3jQPY82TYTM_fVD-nP7GH0sv-7cee9YH1KSqG9FbqJYXNOqsIug1TBNPTn5L0S8QwJIiOAjwYThgV5MEc-TUTerYjjgVq2nuLAof04KfuixAXHQGv5ow5doNoY",
              alt: "Modern brutalist apartment building facade",
              offset: "md:-mt-24",
            },
            {
              name: "ASPEN",
              label: "Asset Management",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1JxRAiCdFDNoFPH5U1g9JJloVtZJ2avpJOYrnH_qQQ2wnv8eHM4h9TZPW8MvLSTwH9SkGBH_yTMa1NZdHX96-ZBRlZIdldXLk0wY-vs4dY_oo_7FMTJZHFRsToXRp9MvB7TXrRxjtfm05mQh9OdbyaGaswkGZPTWs5G1-fs3TTDImZsjeZSOaVg96tvS1vzCH-HJkPpgkPs7qNg7oBTE9q3GV5o_k3x0UdfehOR3w-bgKKsaGnAsELAnbjH726lR5-9J4jsYhwd0",
              alt: "Aerial view of a luxury residential compound",
              offset: "",
            },
          ].map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.15}>
              <div className={`relative group cursor-pointer overflow-hidden aspect-[4/5] ${project.offset}`}>
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40" />
                <div className="absolute bottom-12 left-12 right-12 flex flex-col">
                  <span className="text-surface text-[0.7rem] uppercase tracking-widest mb-2 font-medium">
                    {project.label}
                  </span>
                  <h3 className="text-surface text-6xl md:text-8xl font-headline tracking-tighter leading-none -ml-1">
                    {project.name}
                  </h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-40 bg-tertiary overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnTLzgzn6sMgqekXo8QDxOQMtXd0twOKal8V0XnbP8DEF9noZy5EJtbFNhy0m61IARctYD3OLn2hz10t3b2sI2no945BwQCAq9BcTvCaIoghGD8hsGnE-soSSsMyF-DP0nBJuoWn6Ynk3PcRsWRElD3KAvLGsTElI_Ngwri4yHI_ektkN2MF89lld5U_RrxGXW1QDb9KrF80YZb2QaosMNRhTD2MsxWo1jSiIvdgIvYAkxaHxTb1EMamlh7rlNF9vGFS2_QZp5FEk"
            alt="Technical architectural floor plan"
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
        </div>
        <div className="px-8 max-w-[1440px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <TextReveal>
              <h2 className="text-4xl md:text-7xl font-headline text-surface leading-[1.1] tracking-tight">
                <span className="reveal-line block overflow-hidden">Discipline is our</span>
                <span className="reveal-line block overflow-hidden">primary material.</span>
              </h2>
            </TextReveal>
            <FadeIn delay={0.3}>
              <div className="space-y-8">
                <p className="text-surface-variant/80 font-body text-lg leading-relaxed italic">
                  &ldquo;In an industry prone to chaotic variables, we believe
                  that rigorous control is the only path to architectural and
                  financial excellence.&rdquo;
                </p>
                <div className="grid grid-cols-2 gap-12 pt-8 border-t border-surface/10">
                  <div>
                    <span className="block text-surface text-3xl font-headline mb-2">99.4%</span>
                    <span className="text-surface-variant/60 text-[0.65rem] uppercase tracking-widest">
                      Budget Precision
                    </span>
                  </div>
                  <div>
                    <span className="block text-surface text-3xl font-headline mb-2">12+</span>
                    <span className="text-surface-variant/60 text-[0.65rem] uppercase tracking-widest">
                      Global Awards
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 max-w-[1440px] mx-auto border-b border-outline-variant/10">
        <div className="flex flex-col items-center text-center">
          <TextReveal>
            <h2 className="text-6xl md:text-[8rem] font-headline tracking-tighter mb-16 leading-none">
              <span className="reveal-line block overflow-hidden">Ready for Execution.</span>
            </h2>
          </TextReveal>
          <FadeIn stagger={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full mb-20 text-left">
              <div className="space-y-4">
                <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-secondary">
                  Communication
                </h4>
                <p className="text-xl font-body">+1 (555) 012 3456</p>
                <p className="text-xl font-body">protocol@rockesh.com</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-secondary">
                  Headquarters
                </h4>
                <p className="text-xl font-body leading-tight">
                  1200 Architecture Row,
                  <br />
                  New York, NY 10013
                </p>
              </div>
              <div className="flex items-end justify-start md:justify-end">
                <Link
                  href="/contact"
                  className="px-12 py-6 bg-primary text-surface text-[0.8rem] font-bold tracking-widest uppercase hover:bg-secondary transition-colors w-full md:w-auto text-center"
                >
                  INITIATE PROTOCOL
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify dev server**

```bash
cd /e/rockesh.com && npm run dev
```

Open `http://localhost:3000` and visually verify the Home page renders correctly with animations.

- [ ] **Step 3: Commit**

```bash
cd /e/rockesh.com
git add src/app/page.tsx
git commit -m "feat: build Home page with hero, services, portfolio, philosophy, CTA"
```

---

### Task 5: What We Do Page

**Files:**
- Create: `src/app/what-we-do/page.tsx`

- [ ] **Step 1: Build the What We Do page**

```tsx
// src/app/what-we-do/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "What We Do | ROCKESH",
  description:
    "Precision in execution. We architect investments through development, acquisition, and rigorous project execution.",
};

export default function WhatWeDoPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          <FadeIn>
            <SectionLabel className="mb-6 block">Capabilities</SectionLabel>
          </FadeIn>
          <TextReveal>
            <h1 className="text-[3.5rem] md:text-[5.5rem] leading-[1.1] font-extralight tracking-tight text-primary mb-12 italic font-headline">
              <span className="reveal-line block overflow-hidden">Precision in Execution.</span>
            </h1>
          </TextReveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <FadeIn className="md:col-span-7" delay={0.3}>
            <p className="text-xl md:text-2xl font-light text-on-surface-variant leading-relaxed">
              We don&apos;t just build structures; we architect investments. Every
              brick laid and every contract signed is part of a disciplined
              framework designed for maximum residential impact.
            </p>
          </FadeIn>
          <div className="md:col-span-5 flex justify-end">
            <div className="w-full h-[1px] bg-outline-variant/30 mb-4" />
          </div>
        </div>
      </section>

      {/* Development Section */}
      <section className="bg-surface-container-low py-28 px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeIn className="order-2 md:order-1" direction="left">
            <div className="aspect-[4/5] bg-surface overflow-hidden relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbDgW4ui-dR6Qrs39-q_Wh4K_KDB6ep_jYcvHBBpbm1MVJmPGp4hVX2lvpA2BVymNAjhTCk385n7ez_Nolqh1s17UOzU2ZjsvVBdBJzwOlyNtgNfz3ZTA7kTVXnOymmZnL0wv5y5z4qdqsoeyoaXtsyhF0OC5dOs0GYFSVmc6tF0mt3ojXr5rfHqKSJRKYrunpNt8xg7xZsQwk1RBTQB_JecEHLC_AUWqigmlr8Swm7AIv-0z30-_WjCHFFle0xYskBnLCxFWfeXk"
                alt="Modern architectural construction site"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
          <div className="order-1 md:order-2">
            <FadeIn>
              <SectionLabel className="mb-4 block">01 — Operations</SectionLabel>
              <h2 className="text-5xl font-light mb-8 text-primary font-headline">Development</h2>
              <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">
                Ground-up builds and large-scale renovations. From early planning
                through construction, everything is structured and tracked. We
                treat every square foot as a mathematical equation for value.
              </p>
            </FadeIn>
            <FadeIn stagger={0.1} delay={0.2}>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 pb-6 border-b border-outline-variant/20">
                  <span className="material-symbols-outlined text-primary mt-1">architecture</span>
                  <div>
                    <h4 className="font-medium uppercase text-xs tracking-widest mb-1">Architectural Oversight</h4>
                    <p className="text-sm text-secondary">Maintaining design integrity from blueprint to finishing.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 pb-6 border-b border-outline-variant/20">
                  <span className="material-symbols-outlined text-primary mt-1">inventory</span>
                  <div>
                    <h4 className="font-medium uppercase text-xs tracking-widest mb-1">Material Procurement</h4>
                    <p className="text-sm text-secondary">Sourcing premium finishes that endure both time and trends.</p>
                  </div>
                </li>
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Acquisition Section */}
      <section className="py-28 px-8 bg-surface">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <FadeIn className="max-w-2xl">
              <SectionLabel className="mb-4 block">02 — Strategy</SectionLabel>
              <h2 className="text-5xl font-light mb-8 text-primary font-headline">Acquisition</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Identifying and securing properties with strong upside. Not just
                based on location but on what can realistically be built,
                improved, and executed. We look where others overlook.
              </p>
            </FadeIn>
          </div>
          <FadeIn stagger={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
              {[
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvMbEuJQhC3dasurXv1F6jncsJif04vWLJ_EzI9N_ntzuojl9pEy_HMScuZFdU_Q-NAFjcX2x73ue8U3EmcuF6HLpp2Dzs9iMUq9n_CPdDLJU6NhdNouIjKfM-pmmOTIi2Qq6dU-5r1EeYq94Nwcu4_npfUZiXETXNvaiSNGyRm_X8ej6zOUIrfiEZ8R4heapA31g7fvd0qQS3_odXooLh6ZszNgS3DaZxhOLCa22Fz5W6jUlnK5wGVc3sC53K34Eo6qQIaCo_Dfs",
                  alt: "Contemporary luxury villa at dusk",
                  label: "Metropolitan Portfolio I",
                },
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDnZRhVWs-T06eXgxYnQ6XGmrD70Y1vuIRu2f4iyepoad9x30H8Rb4_hcdJBNC49VV4LGXj69DSI9-KRRqRQvvR43C4zBkgoDSk0gGnhh7aDOy3aG-35zhPZvfSEF2zC6NHVs5btp7hW3zotaKEkvpudvwCADkTdED4y-ZhPZymXhjX7ejqXBzeFZcMHxjXygrkhEtMg0qDniwJaQGZ4K8u_Q-4E28Rl0XFMwb1CSlucsyZvjzp3nH7fcD9xqhTeVqj3Ds_YaH-V8",
                  alt: "Minimalist architectural concrete facade",
                  label: "Adaptive Re-use A1",
                },
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaTluI3s76QNxnA49MLV0fCpLERLOmxOWRTJ78rwlcKBfFeQP8kbNi9vY3NebjFr2Xma8OJBzYK7TCVNcoLibofGpDKa-tlx6glzIfgR8bcD9wLk1k0UHS2-NpDjesSmCFMuU74Ac3jc53eNk7Nc2IFWE1HPkcFIXZlmgc7X1goVd0TPgeIlPsvE3-tw0UGqqvDPO--QQRsMZbtfjGN7j6--dwLdLC6VlpOu9f8RxGtAGveb59-Aowf1C9BjFh-nxwZWEKKJiylsQ",
                  alt: "Ultra-modern living space with double-height ceilings",
                  label: "Coastal Development",
                },
              ].map((img) => (
                <div key={img.label} className="group relative overflow-hidden bg-surface-container aspect-square">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-on-primary font-medium tracking-widest text-xs uppercase">{img.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-28 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <FadeIn>
              <SectionLabel className="mb-4 block">The Methodology</SectionLabel>
              <h2 className="text-5xl font-light text-primary italic font-headline">How We Build</h2>
            </FadeIn>
          </div>
          <FadeIn stagger={0.12}>
            <div className="grid grid-cols-1 md:grid-cols-4 border-t border-primary/10">
              {[
                { num: "01", title: "Underwriting", desc: "Aggressive data analysis to ensure financial viability before the first offer is ever made." },
                { num: "02", title: "Architecture", desc: "Collaborating with leading residential designers to optimize spatial efficiency and aesthetic appeal." },
                { num: "03", title: "Deployment", desc: "Activating on-site crews under strict project management oversight to ensure zero-day delays." },
                { num: "04", title: "Liquidity", desc: "Strategic market positioning to ensure high-velocity exit and maximum return on equity." },
              ].map((step, i) => (
                <div key={step.num} className={`p-10 ${i < 3 ? "border-b md:border-b-0 md:border-r" : ""} border-primary/10 relative`}>
                  <span className="text-[4rem] font-headline text-outline-variant/30 absolute top-4 left-4">{step.num}</span>
                  <div className="mt-16">
                    <h3 className="text-xl font-medium mb-4">{step.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Execution Section */}
      <section className="py-28 px-8 bg-tertiary text-on-tertiary">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <FadeIn className="md:col-span-4">
            <SectionLabel className="text-surface-variant/60 mb-4 block">03 — Delivery</SectionLabel>
            <h2 className="text-5xl font-light mb-8 text-surface leading-tight font-headline">Execution</h2>
            <p className="text-lg text-surface-variant/80 mb-12">
              We run the project. That means: managing vendors, controlling costs,
              tracking progress, pushing timelines. We are the stewards of your
              investment&apos;s momentum.
            </p>
          </FadeIn>
          <FadeIn className="md:col-span-8" stagger={0.1} delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-surface-variant/20">
              {[
                { title: "Vendor Management", desc: "Direct relationships with specialist trades. We don't hire just anyone; we hire the best and manage them with rigorous precision." },
                { title: "Cost Control", desc: "Real-time budget tracking. We maintain a zero-tolerance policy for unexpected overhead, ensuring margins are protected." },
                { title: "Progress Tracking", desc: "Digital logging of every milestone. You see what we see, providing complete transparency into the development lifecycle." },
                { title: "Timeline Integrity", desc: "Compounding gains through speed. We minimize the interval between acquisition and exit without compromising quality." },
              ].map((card) => (
                <div key={card.title} className="bg-tertiary p-12">
                  <h4 className="text-2xl font-light mb-6 text-surface font-headline">{card.title}</h4>
                  <p className="text-sm text-surface-variant/70 leading-relaxed mb-6">{card.desc}</p>
                  <div className="h-px w-12 bg-surface-variant/40" />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-8 bg-surface border-t border-outline-variant/10">
        <div className="max-w-[1440px] mx-auto text-center">
          <TextReveal>
            <h2 className="text-[4.5rem] md:text-[7rem] font-headline font-extralight tracking-tighter text-primary mb-12 italic">
              <span className="reveal-line block overflow-hidden">Ready to Build?</span>
            </h2>
          </TextReveal>
          <FadeIn delay={0.4}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="bg-primary text-on-primary px-12 py-5 label-text hover:bg-on-surface-variant transition-colors w-full md:w-auto text-center">
                PARTNER WITH US
              </Link>
              <button className="bg-transparent border border-outline-variant text-primary px-12 py-5 label-text hover:bg-surface-container-low transition-colors w-full md:w-auto">
                DOWNLOAD PORTFOLIO
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify and commit**

```bash
cd /e/rockesh.com && npm run build
git add src/app/what-we-do/
git commit -m "feat: build What We Do page with development, acquisition, process, execution sections"
```

---

### Task 6: Projects Page

**Files:**
- Create: `src/app/projects/page.tsx`

- [ ] **Step 1: Build the Projects page**

```tsx
// src/app/projects/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Projects | ROCKESH",
  description: "Defining the landscape of modern luxury through precision engineering and intentional aesthetics.",
};

const ARCHIVE_PROJECTS = [
  { year: "2024", name: "Brentwood Oasis", type: "Residential", location: "In Progress" },
  { year: "2023", name: "The Obsidian House", type: "New Construction", location: "Palm Springs, CA" },
  { year: "2022", name: "Echo Park Studio", type: "Commercial", location: "Los Angeles, CA" },
  { year: "2021", name: "Laguna Heights", type: "Modern Renovation", location: "Orange County, CA" },
  { year: "2020", name: "Hollywood Hills Sanctuary", type: "Estate", location: "Hollywood, CA" },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-8 pt-24 pb-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <TextReveal>
            <h1 className="font-headline text-7xl md:text-[9rem] leading-[0.9] tracking-tighter max-w-3xl">
              <span className="reveal-line block overflow-hidden">Architectural</span>
              <span className="reveal-line block overflow-hidden">Integrity.</span>
            </h1>
          </TextReveal>
          <FadeIn className="pb-4 max-w-sm" delay={0.4}>
            <p className="text-secondary font-body leading-relaxed">
              Defining the landscape of modern luxury through precision
              engineering and intentional aesthetics. Our portfolio spans coastal
              estates to urban sanctuaries.
            </p>
          </FadeIn>
        </div>
        <div className="w-full h-px bg-outline-variant/20 mt-16" />
      </section>

      {/* Featured: Malibu */}
      <section className="relative w-full h-screen overflow-hidden group">
        <div className="absolute inset-0 bg-primary/10 z-10 group-hover:bg-transparent transition-colors duration-700" />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0CGQuei9clj4FVBh8NOOmeN034efTHtRA0-lv-mJ_00mvDAsLxrdDzC77DYE9B6BB3mc0toVNnSVCK1fz6hQA9htF2KQ6kuZGCq80eXWTtq9M1XhWAcaKPFuyo22GwtMxdbL9Er1ifVI7TapglY1dvKCjv4cuwMiQHu0-ZH-9FyQ4iFWQDpppqA1SYGYIdzbLeEtlUNNpZ1BT_v0vT2NBhNOK1nsBOBOWBi2zvr3ZvV3HTvOw8OUvwTDUYmh_Csq7iDjz126EWVY"
          alt="Modernist luxury villa in Malibu overlooking the Pacific Ocean"
          fill
          sizes="100vw"
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
          priority
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16 text-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-[0.75rem] font-medium tracking-[0.3em] uppercase mb-4 block">Coastal Contemporary</span>
              <h2 className="font-headline text-8xl md:text-[12rem] leading-none -ml-2 mix-blend-difference">MALIBU</h2>
            </div>
            <div className="flex flex-col gap-2 border-l border-white/20 pl-8 mb-4">
              <span className="text-[0.75rem] font-medium tracking-widest uppercase opacity-80">NEW CONSTRUCTION</span>
              <span className="text-3xl font-headline italic">12,200 SQ FT</span>
              <span className="text-[0.75rem] font-medium tracking-widest uppercase opacity-80">MALIBU, CA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-8 py-24 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8">
        {/* Hidden Hills */}
        <FadeIn className="md:col-span-8 flex flex-col gap-6 group">
          <div className="aspect-[16/9] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-hRhTU5zPbb4DCS5yV_9j4O8V-hcYbBhuFHyje6f7E_v4YD0H-RjqLFDOtTM7ooAh0i8RiT0TiK6VRCWyPwLZadH3BXbaunBnO5GgjzNI6Z1eCZH-npRpKWhEZ18Rzj1tSbwTAaoMnc69Ld5t9vWbggAsMapldEYBWFKr5--0OxRXbf0FvjSm8XEXABds_lrl2NGxO1LWDteyU9fIYUabbXQpkdbHSWbctU7vkOs8jKNlzdgr9dMi6zrElJ_XAKfyAZ52YnOJ8E8"
              alt="Expansive brutalist mansion in Hidden Hills"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div className="flex justify-between items-start">
            <div className="max-w-md">
              <h3 className="font-headline text-5xl mb-4">HIDDEN HILLS</h3>
              <p className="text-secondary leading-relaxed">A monolithic residence that merges indoor and outdoor living through seamless glass transitions and tectonic materiality.</p>
            </div>
            <div className="text-right">
              <span className="block text-[0.75rem] font-bold tracking-widest uppercase">8,400 SQ FT</span>
              <span className="block text-[0.75rem] text-secondary tracking-widest uppercase">COMPLETED 2023</span>
            </div>
          </div>
        </FadeIn>

        {/* Bel Air */}
        <FadeIn className="md:col-span-4 flex flex-col gap-6 md:mt-32 group" delay={0.2}>
          <div className="aspect-[3/4] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCONfIcHYGnZcceumv77USK6BbQzfCYDDBqePC4VBDhxwGRy6RHoBkjdUtsCzxFKNhfziUXacdi7zTAXIOZxDepYgyzb53XTuiHjKYewCtpOw06w7aOwi9Mo_BKcgzR4LYEdF9ze2nAY2rBk1KlEfA9lKnMCIU8AEVroLrpQoCqFNMbuKMucUgZvcHTRtgDGj2DRUKmszzDy6zavx4CHKGDpA8ZzLR7ouJkYplNEZ22Le_JAGkwQzAVawru4Tnu6iB9x6aRyu99Wt8"
              alt="Minimalist pool area of a Bel Air estate"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">BEL AIR</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">RENOVATION / 6,500 SQ FT</span>
          </div>
        </FadeIn>

        {/* Inline CTA */}
        <div className="md:col-span-12 py-16 flex justify-center items-center border-y border-outline-variant/20">
          <Link href="/contact" className="group flex items-center gap-8">
            <span className="font-headline text-4xl md:text-6xl italic group-hover:opacity-60 transition-opacity">Ready to build your legacy?</span>
            <div className="bg-primary text-on-primary w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
              <span className="material-symbols-outlined text-3xl">arrow_outward</span>
            </div>
            <span className="text-[0.75rem] font-bold tracking-widest uppercase">INQUIRE NOW</span>
          </Link>
        </div>

        {/* Trousdale */}
        <FadeIn className="md:col-start-2 md:col-span-5 flex flex-col gap-6 group">
          <div className="aspect-square overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2O3WxdbDCTsEbTpxQ3v3rPWqzXqdig8NINae2cDmuAa1GJBt1bMk9ba_8-Wc9Ex7nLDe8TkstJ2oZI3NuXWfJa3kiGSr-M_r4OayBg6fhWV6kF0EjS6nkfRdcNqV2uHDp2Wn5at_uAK2TnJv9aKSlsNItcG_DBP7OATJwxz8of_5-74MnLmjrkghzXkmu8K7aXn3zOjnkYknuKBind4telh_5YoYPnwxG6Ow91Ypctn8srnILcNQJp_9rol5vxY6ebMLT24EBSU0"
              alt="Interior of a luxury Trousdale estate"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">TROUSDALE</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">NEW CONSTRUCTION / 5,200 SQ FT</span>
          </div>
        </FadeIn>

        {/* Pacific Palisades */}
        <FadeIn className="md:col-span-6 flex flex-col gap-6 md:mt-[-8rem] group" delay={0.15}>
          <div className="aspect-[4/5] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC17IPxMRwWJLyBiYKYk4YpJf1-nLyptlxpLzrw0RjQwH0UxvlGpoW8XkaSIM4czkNZoH6hTAC7fzKZZWtFZIEPSd1YpLgRCEYb6lYXifgG0ukpPW0z2SN6TYMXUALveL-viGa4rGE4-gRSp--txwy5dQ8ch4QNjP8qFcI0k4Meff-_U1ZSxU8XvyQpM8X6bCV1KwOth_6zgiJGik97bv8XNQzTw1gwmaz0PF0K5CX98Pu2H5dANJUPpJOj7lseOhCrZULdNzWQ2L4"
              alt="Modern architectural house in Pacific Palisades"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">PALISADES</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">ESTATE / 9,100 SQ FT</span>
          </div>
        </FadeIn>
      </section>

      {/* Archives */}
      <section className="bg-surface-container-low py-32 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between mb-20 gap-8">
            <TextReveal>
              <h2 className="font-headline text-5xl md:text-7xl">
                <span className="reveal-line block overflow-hidden">Archives</span>
                <span className="reveal-line block overflow-hidden">2020&mdash;2024</span>
              </h2>
            </TextReveal>
            <FadeIn className="max-w-xs md:text-right" delay={0.3}>
              <p className="text-secondary text-[0.875rem] uppercase tracking-widest leading-loose">
                A chronological record of our architectural evolution and
                structural exploration.
              </p>
            </FadeIn>
          </div>
          <FadeIn stagger={0.08}>
            <div className="space-y-0">
              {ARCHIVE_PROJECTS.map((project, i) => (
                <div
                  key={project.name}
                  className={`grid grid-cols-2 md:grid-cols-12 py-8 border-t ${i === ARCHIVE_PROJECTS.length - 1 ? "border-b" : ""} border-outline-variant/30 group hover:bg-surface-bright transition-colors px-4`}
                >
                  <div className="md:col-span-2 text-[0.75rem] font-medium text-secondary">{project.year}</div>
                  <div className="md:col-span-5 font-headline text-2xl group-hover:translate-x-4 transition-transform">{project.name}</div>
                  <div className="hidden md:block md:col-span-3 text-[0.75rem] tracking-widest text-secondary uppercase">{project.type}</div>
                  <div className="text-right md:col-span-2 text-[0.75rem] tracking-widest uppercase">{project.location}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify and commit**

```bash
cd /e/rockesh.com && npm run build
git add src/app/projects/
git commit -m "feat: build Projects page with Malibu hero, project grid, archives"
```

---

### Task 7: Why Page

**Files:**
- Create: `src/app/why/page.tsx`

- [ ] **Step 1: Build the Why page**

```tsx
// src/app/why/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Why ROCKESH | The Architectural Editor",
  description: "Development is a fractured process. Rockesh applies the Monolith Philosophy for zero-drift execution.",
};

export default function WhyPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-8 py-20 md:py-32 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-10">
            <FadeIn>
              <SectionLabel className="mb-8 block">THE RATIONALE</SectionLabel>
            </FadeIn>
            <TextReveal>
              <h1 className="text-6xl md:text-[5.5rem] leading-[0.95] tracking-tight font-light text-primary mb-12 italic font-headline">
                <span className="reveal-line block overflow-hidden">Development is a</span>
                <span className="reveal-line block overflow-hidden">fractured process.</span>
              </h1>
            </TextReveal>
            <FadeIn className="max-w-2xl" delay={0.4}>
              <p className="text-xl md:text-2xl font-normal leading-relaxed text-on-surface-variant">
                Most development projects fail during execution. Costs creep.
                Timelines stretch. The vision dissipates between the blueprint and
                the build.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Full-bleed Image */}
      <section className="w-full px-8 mb-40">
        <div className="aspect-[21/9] w-full overflow-hidden relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGEcgDM3GAraGCOUAnUf8N7LvUWYNFT-HXzR-uc_11v84vLaAXR5bSkI45Yi_M9OtQ5X1HFnyNEhYLUZ9RwohfQwQ4Ob_z1ppzEYvdD1Zzq0TNvUsGDCnen2hmIeHzx0foM94P98nBmwt3z7AFoCuKUzzixADrdScxI8i7Zomt2HxoxaDxlzOQ7GvAaPuhJTa0WSJhw0oqyeEqyl2RricR4WkKHm86Ad-hb8h_RFxrFsWqeQcT4CsizodCW1KhsAfuvQrlLiIMp8Q"
            alt="Monolithic concrete architectural structure"
            fill
            sizes="100vw"
            className="object-cover grayscale brightness-90 hover:scale-105 transition-transform duration-1000"
          />
        </div>
      </section>

      {/* Structural Weaknesses */}
      <section className="px-8 py-20 max-w-[1440px] mx-auto border-t border-primary/10">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-4xl font-light tracking-tight text-primary font-headline">Structural Weaknesses</h2>
          </div>
        </FadeIn>
        <FadeIn stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-px md:bg-primary/10">
            {[
              { num: "01 / EROSION", title: "Financial Erosion", desc: "Budgets expand as hidden costs emerge from uncoordinated vendors. Without central oversight, the financial integrity of the project dissolves." },
              { num: "02 / DRIFT", title: "Chronology Drift", desc: "Timelines slip. A single delay in the chain triggers a cascade of inefficiencies. Execution lacks the momentum required for architectural precision." },
              { num: "03 / DILUTION", title: "Diluted Vision", desc: "Vendors operate in silos, prioritizing convenience over intent. The original vision fades as compromises are made without the designer present." },
            ].map((item) => (
              <div key={item.num} className="bg-surface md:p-12">
                <span className="text-[0.7rem] uppercase tracking-widest text-secondary mb-4 block">{item.num}</span>
                <h3 className="text-2xl mb-6 font-headline">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed mb-8">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Monolith Philosophy */}
      <section className="bg-primary text-on-primary py-32 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
            <FadeIn className="md:col-span-8">
              <SectionLabel className="text-on-primary-container mb-12 block">OUR ARCHITECTURE OF PROCESS</SectionLabel>
              <h2 className="text-5xl md:text-7xl font-light leading-tight font-headline">
                The Monolith Philosophy.
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.3}>
            <div className="mt-20 md:mt-32 max-w-4xl">
              <p className="text-2xl md:text-4xl italic font-extralight leading-tight font-headline text-primary-fixed">
                &ldquo;We stay close to every part of the process so nothing
                drifts and nothing gets missed.&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Zero Drift Execution */}
      <section className="px-8 py-32 max-w-[1440px] mx-auto">
        <FadeIn>
          <div className="mb-24">
            <SectionLabel className="mb-8 block">THE METHODOLOGY</SectionLabel>
            <h2 className="text-5xl font-light tracking-tight text-primary font-headline">Zero Drift Execution.</h2>
          </div>
        </FadeIn>
        <FadeIn stagger={0.12}>
          <div className="space-y-0">
            {[
              { num: "01", title: "Blueprint Hardening", desc: "We stress-test every specification before a single shovel hits the ground. Our blueprints aren't suggestions; they are immutable directives." },
              { num: "02", title: "Material Chain", desc: "Direct procurement from primary sources ensures that the tactile quality of the project is never compromised by secondary market substitutions." },
              { num: "03", title: "Precision Handover", desc: "A meticulous final inspection where every joint, surface, and system is verified against our original architectural manifesto." },
            ].map((step, i) => (
              <div
                key={step.num}
                className={`grid grid-cols-1 md:grid-cols-12 border-t ${i === 2 ? "border-b" : ""} border-primary/10 py-12 group hover:bg-surface-container-low transition-colors duration-500`}
              >
                <div className="md:col-span-1 text-[0.75rem] font-bold text-primary py-1">{step.num}</div>
                <div className="md:col-span-4">
                  <h3 className="text-3xl font-light mb-4 md:mb-0 font-headline">{step.title}</h3>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-on-surface-variant leading-relaxed max-w-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="px-8 py-32 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto text-center">
          <TextReveal>
            <h2 className="text-5xl md:text-6xl font-light mb-16 italic font-headline text-primary">
              <span className="reveal-line block overflow-hidden">Experience the certainty</span>
              <span className="reveal-line block overflow-hidden">of precision.</span>
            </h2>
          </TextReveal>
          <FadeIn delay={0.4}>
            <Link href="/contact" className="inline-block bg-primary text-on-primary text-[0.8rem] tracking-[0.2em] font-medium px-16 py-6 hover:bg-on-surface-variant transition-colors duration-300">
              OUR PROTOCOL
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify and commit**

```bash
cd /e/rockesh.com && npm run build
git add src/app/why/
git commit -m "feat: build Why page with problems grid, monolith philosophy, zero drift execution"
```

---

### Task 8: Contact Page

**Files:**
- Create: `src/app/contact/page.tsx`

- [ ] **Step 1: Build the Contact page**

```tsx
// src/app/contact/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Contact | ROCKESH",
  description: "Let's discuss your vision for precision. High-end residential development inquiry.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-8 pt-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <TextReveal trigger={false}>
              <h1 className="text-[3.5rem] md:text-[5rem] font-headline leading-[1.1] tracking-tight text-primary mb-12">
                <span className="reveal-line block overflow-hidden">Let&apos;s discuss your</span>
                <span className="reveal-line block overflow-hidden">vision for precision.</span>
              </h1>
            </TextReveal>
          </div>
          <FadeIn className="lg:col-span-4 pb-2" delay={0.5}>
            <p className="text-lg md:text-xl text-secondary font-body leading-relaxed max-w-sm">
              High-end residential development requires a standard of
              communication equal to the standard of execution. Our team is ready
              to review your technical requirements.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Studio & Form */}
      <section className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-20 pb-24">
        {/* Left: Our Studio */}
        <FadeIn className="lg:col-span-4">
          <h2 className="text-[0.75rem] uppercase font-body tracking-[0.2em] text-secondary mb-12 flex items-center gap-4">
            <span className="w-8 h-px bg-outline-variant/30" /> Our Studio
          </h2>
          <div className="space-y-16">
            <div>
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4">
                Location
              </label>
              <address className="not-italic text-xl font-body text-primary leading-relaxed">
                142 Execution Plaza, Ste 900
                <br />
                Austin, Texas 78701
              </address>
              <div className="mt-8 w-full h-[300px] bg-surface-container-low overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC017oTtgisdSGpdchK1HUPrlhdIChO_2Bhcgb4EcajNpsgQw01vJcFU3AqrCloL3bml145oHd6LZoJnJuaZ1WXj4RTyHBu1_YTtOMw2j9JOS94p_SnBIR5ov16qiBdE9PpJce3E21ijoVBQlvgnmE-IeSd0jBZSy5QODyB_40ZPpnR3d277g8qgZ3hm4SKTpaea5gflwpmQu2rhAO12v67xLtOLYMx2zEQuK1gJbk1UqBDTnAA4wCiQEd3IPZf7e7UWA2csvj_seU"
                  alt="Minimalist architectural map of Austin Texas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4">
                Direct Inquiry
              </label>
              <a
                className="block text-xl font-body text-primary hover:text-secondary transition-colors mb-2"
                href="tel:+15128821904"
              >
                +1 (512) 882 1904
              </a>
              <a
                className="block text-xl font-body text-primary hover:text-secondary transition-colors"
                href="mailto:projects@rockesh.com"
              >
                projects@rockesh.com
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Right: Inquiry Form */}
        <FadeIn className="lg:col-span-8" delay={0.2}>
          <form className="space-y-0 border-t border-l border-outline-variant/20">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 border-r border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Full Name
                </label>
                <input
                  className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 placeholder:text-outline-variant/40"
                  placeholder="ALEXANDER VANCE"
                  type="text"
                  required
                />
              </div>
              <div className="p-8 border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Email Address
                </label>
                <input
                  className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 placeholder:text-outline-variant/40"
                  placeholder="CLIENT@DOMAIN.COM"
                  type="email"
                  required
                />
              </div>
              <div className="p-8 border-r border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Project Type
                </label>
                <select className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 appearance-none cursor-pointer">
                  <option>PRIVATE RESIDENCE</option>
                  <option>ESTATE MASTERPLAN</option>
                  <option>COMMERCIAL REHABILITATION</option>
                  <option>OTHER</option>
                </select>
              </div>
              <div className="p-8 border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Estimated Timeline
                </label>
                <select className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 appearance-none cursor-pointer">
                  <option>IMMEDIATE REVIEW</option>
                  <option>6-12 MONTHS</option>
                  <option>PLANNING PHASE</option>
                </select>
              </div>
            </div>
            <div className="p-8 border-b border-outline-variant/20 group">
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                Project Brief
              </label>
              <textarea
                className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 resize-none placeholder:text-outline-variant/40"
                placeholder="DESCRIBE THE SCALE AND ARCHITECTURAL INTENT OF THE PROJECT..."
                rows={4}
              />
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-8 gap-8">
              <div className="flex items-center gap-3 text-secondary">
                <span
                  className="material-symbols-outlined text-[1.2rem]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <span className="text-[0.65rem] uppercase font-body tracking-widest">
                  Confidential Submission
                </span>
              </div>
              <button
                className="w-full md:w-auto bg-primary text-on-primary px-16 py-6 text-[0.75rem] font-medium tracking-[0.2em] uppercase hover:bg-tertiary transition-all"
                type="submit"
              >
                SUBMIT INQUIRY
              </button>
            </div>
          </form>
        </FadeIn>
      </section>

      {/* Closing Quote */}
      <section className="mt-16 mb-20 max-w-[1440px] mx-auto px-8 text-center">
        <div className="py-32 border-y border-outline-variant/20 relative overflow-hidden">
          <TextReveal>
            <h2 className="text-4xl md:text-7xl font-headline italic text-primary max-w-4xl mx-auto leading-tight">
              <span className="reveal-line block overflow-hidden">&ldquo;Execution is the only</span>
              <span className="reveal-line block overflow-hidden">measure of intent.&rdquo;</span>
            </h2>
          </TextReveal>
          <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/10 -z-0" />
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify and commit**

```bash
cd /e/rockesh.com && npm run build
git add src/app/contact/
git commit -m "feat: build Contact page with studio info, inquiry form, closing quote"
```

---

### Task 9: Final Build Verification & Cleanup

**Files:**
- Modify: `src/app/layout.tsx` (if needed)
- Clean: Remove any default Next.js boilerplate files

- [ ] **Step 1: Remove boilerplate files**

```bash
cd /e/rockesh.com
rm -f src/app/favicon.ico public/next.svg public/vercel.svg public/file.svg public/globe.svg public/window.svg 2>/dev/null
```

- [ ] **Step 2: Add .gitignore entry for superpowers**

```bash
cd /e/rockesh.com
echo ".superpowers/" >> .gitignore
```

- [ ] **Step 3: Full production build**

```bash
cd /e/rockesh.com && npm run build
```

Expected: Build succeeds with no errors. All 5 routes statically generated.

- [ ] **Step 4: Run dev server and visually verify all pages**

```bash
cd /e/rockesh.com && npm run dev
```

Check each page at:
- `http://localhost:3000/` — Home
- `http://localhost:3000/what-we-do` — What We Do
- `http://localhost:3000/projects` — Projects
- `http://localhost:3000/why` — Why
- `http://localhost:3000/contact` — Contact

Verify: navigation works between all pages, animations fire on scroll, images load, mobile menu works.

- [ ] **Step 5: Final commit**

```bash
cd /e/rockesh.com
git add -A
git commit -m "chore: cleanup boilerplate, verify production build"
```
