# Technical Implementation Plan: The Men's Revival Chamber

## 1. Architecture Overview
- **Framework**: Next.js 15/16 (App Router, TypeScript) with `output: "export"` and `images: { unoptimized: true }` producing pure static HTML/CSS/JS inside `out/` for **Cloudflare Pages** (zero cold starts, global edge CDN).
- **Styling**: Pure semantic CSS + Tailwind CSS v4 (or clean hand-tuned CSS custom properties in `src/app/globals.css`) — wait: hand-tuned CSS custom properties yield **smaller CSS payload (~8–12 KB)**, crystal-clear comments for manual editing, exact control over contrast ratios, and zero Purge/Tailwind config complexity!
- **Fonts**: `next/font/google` loading `Cormorant Garamond` (weights 400, 500, 600, 700, italic 400) and `Inter` (weights 400, 500, 600, 700) self-hosted automatically at build time with `display: "swap"`.
- **Booking Integration**: Dedicated client component `BookingDrawer.tsx` providing:
  - Instant modal/drawer selection between **Single Session** and the **3 Membership Tiers**.
  - On-demand Cal.com inline embed script loader (only fetched when a user clicks to book — keeps Lighthouse Performance at 100!).
  - Direct **Stripe Payment Link** / **Stripe Checkout** CTA for deposit + first session / recurring billing, plus configurable **Member Portal** link ("Log In") in the header.
  - Clear setup banner fallback ONLY while placeholder booking URLs remain unconfigured, with direct Instagram DM fallback button so no visitor hits a dead end.
- **Data Isolation**: `src/lib/site-config.ts` holds every editable string, price, perk, address, policy, FAQ, social URL, Cal.com slug, Stripe link, and `TODO` placeholder.

## 2. File Layout
```
.
├── .specify/memory/constitution.md
├── specs/001-mens-revival-website/{spec,plan,tasks}.md
├── public/
│   ├── images/              # Optimized WebP + PNG sanctuary visuals & logo
│   ├── favicon.ico / .svg / apple-touch-icon.png / icon-192.png / icon-512.png
│   ├── og-image.jpg         # 1200x630 Open Graph preview image
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── ai.txt
│   ├── _headers             # Cloudflare Pages security + caching headers
│   └── _redirects           # Clean trailing-slash / legacy rules
├── src/
│   ├── app/
│   │   ├── globals.css      # Design tokens, contrast-verified palette, animations
│   │   ├── layout.tsx       # Fonts, metadata, OG, canonical, JSON-LD @graph
│   │   ├── page.tsx         # Landing page composing all sanctuary sections
│   │   ├── privacy-policy/page.tsx
│   │   └── not-found.tsx    # Outputs out/404.html (styled sanctuary 404)
│   ├── components/
│   │   ├── Header.tsx       # Sticky glass nav, logo, mobile menu, Book & Log In
│   │   ├── BookingContext.tsx # Client state opening BookingDrawer to any plan
│   │   ├── BookingDrawer.tsx  # Cal.com on-demand embed + Stripe payment modal
│   │   ├── AmbientEmbers.tsx  # Ultra-light CSS/canvas warm candle glow (prefers-reduced-motion safe)
│   │   ├── RevealObserver.tsx # Tiny IntersectionObserver for staggered entrance
│   │   ├── FaqAccordion.tsx   # Accessible semantic <details>/<summary> FAQ
│   │   ├── MobileBookBar.tsx  # Subtle sticky mobile bottom CTA bar
│   │   └── Footer.tsx         # NAP, Instagram, Privacy Policy, copyright
│   └── lib/
│       ├── site-config.ts   # SINGLE EDITABLE FILE for all business data
│       └── schema.ts        # Typed JSON-LD @graph builder
└── next.config.ts
```

## 3. Contrast & Palette Audit (Targets)
| Token | Hex | Background | Ratio | Rating |
|---|---|---|---|---|
| `--text-primary` | `#F6EFE6` | `#0C0907` | ~17.6:1 | AAA |
| `--text-secondary` | `#D7CBB9` | `#0C0907` | ~12.4:1 | AAA |
| `--text-muted` | `#B5A48E` | `#16100C` | ~7.4:1 | AAA |
| `--gold-bright` | `#E8C089` | `#16100C` | ~10.4:1 | AAA |
| `--gold-mid` | `#D4A162` | `#16100C` | ~7.5:1 | AAA |
| `--btn-text` | `#140E09` | `#D8A464` (CTA fill) | ~8.1:1 | AAA |

Using dark espresso text (`#140E09`) on warm copper-gold buttons gives ~8:1 contrast (far safer and richer than white text on gold!). Outline buttons use `#F6EFE6` text on `#1A120C` (16+:1) with crisp bronze border.

## 4. Verification Plan
1. Run `npm run build` and verify zero TypeScript/Next/export warnings and presence of `out/index.html`, `out/404.html`, `out/privacy-policy/index.html`, `out/robots.txt`, `out/sitemap.xml`, `out/llms.txt`, `out/ai.txt`.
2. Validate JSON-LD syntax, meta description length (strictly 150–160 chars), single `<h1>` per page, canonical URLs, OG tags, internal links, and image alt text programmatically.
3. Run Google Lighthouse CLI (if available / via `npx lighthouse` or Playwright/Chrome check) against a local static server serving `out/` on desktop & mobile, fixing any issue until scores hit 100 (or reporting exact external limits if Chrome isn't available).
4. Verify contrast ratios mathematically via WCAG 2.1 luminance formula for every CSS token pair.
