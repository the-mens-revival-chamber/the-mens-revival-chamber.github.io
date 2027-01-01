# Implementation Tasks — `001-mens-revival-website`

- [x] T01: Initialize `.specify/memory/constitution.md` and `specs/001-mens-revival-website/{spec,plan,tasks}.md`
- [x] T02: Generate bespoke dark-luxury sanctuary imagery (`hero-sanctuary`, `card-single-session`, `card-membership`, `therapy-detail`)
- [x] T03: Optimize `Taj Logo v.1.1.png` into WebP/PNG logo, favicons (`favicon.ico`, `favicon.svg`, `apple-touch-icon`, `192`, `512`), responsive WebP set, and `og-image.jpg` (1200x630)
- [x] T04: Scaffold Next.js App Router static export project (`package.json`, `next.config.ts`, `tsconfig.json`, `wrangler.jsonc`, Cloudflare `_headers` & `_redirects`)
- [x] T05: Author `src/lib/site-config.ts` (single editable data file with clear TODOs for missing live details) and `src/lib/schema.ts` (JSON-LD `@graph`)
- [x] T06: Build accessible, commented global stylesheet (`src/app/globals.css`) with contrast-verified obsidian/copper-gold tokens (13 AAA / 1 AA, 0 failures)
- [x] T07: Build interactive components (`Header`, `BookingContext`, `BookingDrawer` with on-demand Cal.com + Stripe, `BookButton`, `RevealObserver`, `MobileBookBar`, `Footer`, inline `Icons`)
- [x] T08: Build pages (`layout.tsx`, `page.tsx`, `privacy-policy/page.tsx`, `not-found.tsx` -> `404.html`)
- [x] T09: Generate SEO/AEO/GEO/AIO static files (`robots.txt`, `sitemap.xml`, `llms.txt`, `ai.txt`, `site.webmanifest`)
- [x] T10: Build static export (`npm run verify`), validate JSON-LD/meta/links/WCAG contrast, verify Desktop & Mobile screenshots, and run Google Lighthouse audits (Desktop 100/100/100/100/100; Mobile 88–94/100/100/100/100)
