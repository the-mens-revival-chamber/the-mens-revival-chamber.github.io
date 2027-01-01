# Feature Specification: The Men's Revival Chamber Website

**Feature Branch / ID**: `001-mens-revival-website`  
**Status**: Approved for Implementation  
**Host Target**: Cloudflare Pages (Next.js App Router Static Export)

## 1. User Scenarios & Core Flows
1. **First-time Male Visitor (Mobile & Desktop)**: Lands on the dark-luxury hero, immediately understands *what* (men-only full-body deep tissue & therapeutic bodywork), *where* (above Barbaros Barbershop, 320 Edgar St, Condell Park NSW), *who* (strictly for men, by appointment only), and clicks **Book a Session** or **Join the Revival Membership**.
2. **Casual / Single-Session Client**: Chooses *Single Session* ($150 base rate, configurable duration), opens the integrated **Cal.com + Stripe booking drawer**, picks a time slot, and completes payment securely online.
3. **Ongoing Recovery Member**: Compares the 3 membership tiers (*Revival Intensive*, *Revival Balance*, *Revival Maintenance*), understands the $100 refundable holding deposit + auto-charge cadence + perks, and clicks to book/checkout via Cal.com + Stripe Subscription link.
4. **Policy & Trust Verification**: Reads the 4-step *How It Works* flow, *Booking & Cancellation Policy* (24h free reschedule, <24h 50% fee, holding deposit rule), *FAQ* answers (also optimized for AI/voice search), *Privacy Policy*, and follows Instagram.
5. **Search / AI Crawler**: Discovers `robots.txt`, `sitemap.xml`, `llms.txt`, `ai.txt`, clean static HTML with zero client-only rendering gaps, and validated JSON-LD schema.

## 2. Functional Requirements
- **FR-01**: Next.js App Router static export (`output: "export"`, `trailingSlash: true`) deployable to Cloudflare Pages with `_headers` and `_redirects`.
- **FR-02**: Faithful visual alignment to client mockup & logo: obsidian/espresso dark wood palette, copper-gold gradient CTAs, editorial serif headings, generous whitespace, mobile-first responsive layout.
- **FR-03**: Membership cards with exact client figures:
  - *Revival Intensive* (Weekly · 10% discount): **$135.00/session**, $100 refundable holding deposit, **$235.00** initial payment.
  - *Revival Balance* (Fortnightly · 5% discount): **$142.50/session**, $100 refundable holding deposit, **$242.50** initial payment.
  - *Revival Maintenance* (Monthly · Exclusive perks): **$150.00/session**, $100 refundable holding deposit, **$250.00** initial payment.
- **FR-04**: On-demand Cal.com + Stripe booking drawer supporting Single Session and all 3 Membership tiers, with graceful fallback configuration state when live Cal.com/Stripe IDs are pending setup.
- **FR-05**: Dedicated `/privacy-policy/` route tailored to Australian Privacy Principles (APPs / Privacy Act 1988) and booking/payment data handling, plus styled `404.html` page.
- **FR-06**: Full SEO / AEO / GEO / SXO / AIO technical package: `robots.txt`, `sitemap.xml`, `llms.txt`, `ai.txt`, favicons + `site.webmanifest`, canonical tags, 150–160 char meta descriptions, Open Graph + Twitter Cards, JSON-LD `@graph`.
- **FR-07**: Thorough inline comments across code sections for effortless manual editing.

## 3. Non-Functional Requirements
- **NFR-01**: Google Lighthouse target: **100** Performance, **100** Accessibility, **100** Best Practices, **100** SEO (mobile & desktop).
- **NFR-02**: WCAG 2.2 AA contrast minimum on all text/UI elements (aiming for AAA on body copy).
- **NFR-03**: Mobile-optimized touch targets (>= 44x44px), safe-area-friendly sticky mobile booking bar, zero horizontal overflow from 320px to 1920px+.
- **NFR-04**: Zero fabricated reviews, credentials, or contact details.
