# Beha Plastik — Corporate Website

Modern, high-performance corporate website for Beha Plastik, a plastic injection
manufacturer. Built with Next.js App Router, TypeScript, Tailwind CSS, and
shadcn/ui, with full multilingual support and scroll-based motion.

> **This README is a living document.** Any change to architecture,
> dependencies, or core features must be reflected here in the same change —
> see the Optimization Checklist below for the standards this project holds
> itself to.

## Overview

- Locale-prefixed routing (`/tr`, `/en`, `/ar`, `/es`, `/fr`) via next-intl,
  with automatic RTL layout for Arabic.
- shadcn/ui component primitives (base-ui variant — uses a `render` prop for
  polymorphism instead of Radix's `asChild`).
- Scroll-triggered fade-in animations via a thin Framer Motion wrapper.
- Mobile-first responsive layout, including a Sheet-based drawer nav below
  the `md` breakpoint.

## Tech Stack

| Layer      | Choice                                   |
| ---------- | ----------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)        |
| Language   | TypeScript                                |
| Styling    | Tailwind CSS v4                           |
| Components | shadcn/ui (`@base-ui/react` primitives)   |
| i18n       | next-intl                                 |
| Animation  | Framer Motion                             |
| Icons      | lucide-react                              |

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx        # root layout: fonts, RTL dir, providers, static params
│   │   ├── page.tsx          # home
│   │   ├── about/page.tsx
│   │   ├── products/page.tsx
│   │   ├── contact/page.tsx
│   │   └── not-found.tsx
│   └── globals.css
├── components/
│   ├── ui/                   # shadcn primitives (button, card, select, sheet, ...)
│   ├── layout/                # Header, Footer, LocaleSwitcher, MobileNav
│   └── motion/                # FadeIn — Framer Motion scroll-reveal wrapper
├── i18n/
│   ├── routing.ts             # locale registry (source of truth for supported locales)
│   ├── navigation.ts          # typed Link/useRouter/usePathname wrappers
│   └── request.ts             # per-request locale + message resolution
├── proxy.ts                   # locale detection/redirect (Next.js 16 "proxy" convention)
└── lib/
    └── utils.ts                # cn() helper
messages/
├── tr.json                    # default locale
├── en.json
├── ar.json                    # RTL
├── es.json
└── fr.json
```

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000 — redirects to /tr
npm run build    # production build + type check
npm run start    # serve the production build
npm run lint
```

## Internationalization

**Supported locales:** Turkish (`tr`, default), English (`en`), Arabic (`ar`,
RTL), Spanish (`es`), French (`fr`).

**Message file schema** — every locale file in `messages/` shares the same
keys:

```json
{
  "nav": { "home": "", "about": "", "products": "", "contact": "" },
  "hero": { "title": "", "subtitle": "", "cta": "" },
  "about": { "title": "", "body": "" },
  "products": { "title": "", "viewAll": "" },
  "contact": { "title": "", "cta": "" },
  "footer": { "rights": "" }
}
```

### Adding a new locale

1. Add the locale code to `routing.locales` in [src/i18n/routing.ts](src/i18n/routing.ts).
2. Create `messages/<locale>.json` mirroring the schema above.
3. Add a display label in `LOCALE_LABELS` in
   [src/components/layout/locale-switcher.tsx](src/components/layout/locale-switcher.tsx).
4. If the locale is RTL, add it to the `dir` check in
   [src/app/[locale]/layout.tsx](src/app/[locale]/layout.tsx).
5. Run `npm run build` — the build fails loudly if a locale is registered
   without a matching message file.

All UI strings must live in `messages/*.json`, not hardcoded in components —
this is what keeps every string translatable without a code change.

## Optimization Checklist

These are standing requirements for **all** code and content added to this
project, not just the initial scaffold — apply them by default, without being
asked again.

### Code Commenting Standard

- Every function, non-trivial logic block, or third-party/API integration
  gets a concise comment explaining the **why** and **how** — not a
  restatement of what the code obviously does.
- Comments should help a future developer understand a hidden constraint, a
  non-obvious ordering requirement, or the reason a particular approach was
  chosen over the obvious one (e.g. why fonts are loaded together instead of
  conditionally per locale).

### Responsive Design Standard (Mobile-First)

- No fixed-pixel-width layout containers. Use `max-w-*` (rem-based) with
  `mx-auto` + fluid `px-*` for containers.
- Grids and flex layouts must reflow via breakpoint variants
  (`sm:`/`md:`/`lg:`), starting from a single-column/stacked mobile default.
- Any navigation or interactive element hidden above/below a breakpoint
  (e.g. the desktop nav in `Header`) must have an equivalent for the other
  breakpoint range (e.g. `MobileNav`'s Sheet drawer below `md`) — never hide
  functionality on a viewport without a substitute.
- Verify new pages/components at mobile, tablet, and desktop widths before
  considering the work done.

## Architecture Decisions

- **shadcn `base-ui` variant, not Radix**: this project's `components.json`
  uses `style: "base-nova"`, which is built on `@base-ui/react` rather than
  Radix primitives. Polymorphic components (e.g. `Button`) use a `render`
  prop (`<Button render={<Link href="/x" />} />`) instead of Radix's
  `asChild` pattern. Keep this in mind when adding new shadcn components.
- **RTL via font fallback, not per-locale stylesheets**: Noto Sans Arabic is
  loaded alongside Geist and layered into the `--font-sans` CSS variable
  fallback chain (see `globals.css`), so Arabic glyphs render correctly by
  browser per-glyph fallback without any conditional font-loading logic.
- **`proxy.ts` instead of `middleware.ts`**: Next.js 16 renamed the
  middleware file convention to "proxy" — the next-intl locale-detection
  middleware lives in `src/proxy.ts`.

## Environment Variables

None required yet. Document any new env vars here as they're introduced
(name, purpose, required/optional, example value) — do not let undocumented
env vars accumulate.

## Deployment

Not yet configured. Update this section with the hosting target (e.g.
Vercel) and any required build/runtime settings once deployment is set up.
