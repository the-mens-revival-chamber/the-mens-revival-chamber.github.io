# Project Constitution — The Men's Revival Chamber

Governing principles for specification, design, architecture, and verification (aligned with `github/spec-kit` and repository `CLAUDE.md`).

## 1. Brand & Aesthetic Integrity
- **Identity**: *The Men's Revival Chamber — By Men, For Men*. Tagline: *Restore. Recover. Revive.*
- **Visual Direction**: Dark luxury sanctuary — obsidian espresso backgrounds (`#0B0806`, `#120D09`, `#1A120D`), brushed copper/champagne-gold accents (`#E2B478`, `#C88A4B`, `#A86D36`), warm ivory/sand primary text (`#F6EFE6`, `#CFC3B3`).
- **Typography**: Editorial serif display headings (`Cormorant Garamond` / `Cinzel`-style) paired with clean humanist sans-serif body (`Inter` / `Plus Jakarta Sans`), self-hosted via `next/font` for zero CLS and fast LCP.
- **Authenticity**: Zero fabricated reviews, ratings, credentials, phone numbers, emails, ABNs, or opening hours. Missing live business data is isolated in `src/lib/site-config.ts` with explicit `TODO` markers.

## 2. Accessibility & Contrast (WCAG 2.2 AA/AAA)
- Every foreground/background text combination MUST achieve >= 4.5:1 contrast ratio (target >= 7:1 for body text and >= 3:1 for large display headings / UI boundaries).
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), single `<h1>` per page, keyboard-accessible focus states, skip-to-content link, reduced-motion support (`prefers-reduced-motion: reduce`), and descriptive `alt` text for all content imagery.

## 3. Performance & Lighthouse 100 Contract
- Built as a **Next.js App Router static export** (`output: "export"`) deployed on **Cloudflare Pages** edge CDN.
- Target **100 / 100 / 100 / 100** across Google Lighthouse Performance, Accessibility, Best Practices, and SEO.
- All images pre-optimized (AVIF/WebP + sized PNG fallbacks), explicit `width`/`height` dimensions, `fetchPriority="high"` on LCP hero image only, lazy-loading below the fold.
- Lightweight CSS/IntersectionObserver motion only; zero heavy runtime animation libraries or unused JS bundles.
- Third-party Cal.com embed loads **on demand** inside the booking drawer (click-triggered) so initial page load incurs zero third-party script weight or layout shift.

## 4. Search & AI Discoverability (SEO / AEO / GEO / SXO / AIO)
- Ship complete static crawl/AI artifacts: `robots.txt`, `sitemap.xml`, `llms.txt`, `ai.txt`, `404.html`, Privacy Policy (`/privacy-policy/`), self-referencing canonical URLs, 150–160 char meta descriptions, Open Graph + Twitter Cards.
- Rich validated JSON-LD `@graph` (`HealthAndBeautyBusiness` / `LocalBusiness`, `Service`, `OfferCatalog`, `FAQPage`, `BreadcrumbList`, `WebSite`, `SpeakableSpecification`).
- Direct-answer AEO FAQ copy (40–60 words per answer), conversational headings, clear entity/location naming (Condell Park, Sydney, NSW), and frictionless SXO booking UX.

## 5. Maintainability & Surgical Simplicity
- Single source of truth for all editable business copy, URLs, booking slugs, Stripe links, and policies in `src/lib/site-config.ts`.
- Clear section comments across every layout, component, config, and stylesheet so manual edits require zero guesswork.
