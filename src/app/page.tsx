import React from "react";
import { SITE_CONFIG, formatAud } from "@/lib/site-config";
import { buildHomeSchema } from "@/lib/schema";
import { BookButton } from "@/components/BookButton";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CreditCardIcon,
  CrownIcon,
  GiftIcon,
  InstagramIcon,
  MailCheckIcon,
  MapPinIcon,
  PercentIcon,
  RefreshIcon,
  ShieldIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
} from "@/components/Icons";

/**
 * ============================================================================
 * HOME PAGE — THE MEN'S REVIVAL CHAMBER
 * ============================================================================
 * Pure Server Component rendered to static HTML for instant LCP, complete
 * crawlability (SEO / AEO / GEO / AIO), and Lighthouse 100 across all 4 audits.
 *
 * Manual Editing Guide:
 * - All copy, pricing, perks, FAQ answers, address & booking links come from
 *   `src/lib/site-config.ts`.
 * - Each visual band is clearly delimited below so layout edits are effortless.
 */
export default function HomePage() {
  const schema = buildHomeSchema();

  const benefitIcons = [
    <CalendarIcon key="cal" size={16} />,
    <PercentIcon key="pct" size={16} />,
    <StarIcon key="star" size={16} />,
    <ShieldIcon key="shield" size={16} />,
    <GiftIcon key="gift" size={16} />,
    <RefreshIcon key="refresh" size={16} />,
    <CrownIcon key="crown" size={16} />,
  ];

  const stepIcons = [
    <CalendarIcon key="s1" size={20} />,
    <CreditCardIcon key="s2" size={20} />,
    <MailCheckIcon key="s3" size={20} />,
    <SparklesIcon key="s4" size={20} />,
  ];

  return (
    <>
      {/* ====================================================================
       * JSON-LD STRUCTURED DATA (LocalBusiness, Services, FAQ, Speakable)
       * Validate at https://validator.schema.org/
       * ================================================================= */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ====================================================================
       * SECTION 1: HERO — Candlelit Dark Luxury Sanctuary
       * ================================================================= */}
      <section id="top" className="hero" aria-labelledby="hero-title">
        {/* Background photography + contrast scrim + soft amber lantern glow */}
        <div className="hero-media" aria-hidden="true">
          <picture>
            <source
              srcSet="/images/hero-sanctuary-mobile.webp"
              type="image/webp"
              media="(max-width: 767px)"
            />
            <source srcSet="/images/hero-sanctuary.webp" type="image/webp" />
            <img
              src="/images/hero-sanctuary.jpg"
              alt=""
              width={1408}
              height={768}
              fetchPriority="high"
              decoding="sync"
              className="hero-img"
            />
          </picture>
          <div className="hero-scrim" />
          <div className="hero-glow" />
        </div>

        <div className="container">
          <div className="hero-content">
            <p className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>Strictly for Men · Condell Park, Sydney</span>
            </p>

            <h1 id="hero-title" className="hero-title">
              Massage Therapy
              <br />
              For Men
            </h1>

            <p className="hero-pillars">
              {SITE_CONFIG.pillars.join("  •  ")}
            </p>

            <div className="hero-divider" aria-hidden="true" />

            <p id="hero-summary" className="hero-summary">
              A dedicated men-only sanctuary for full-body deep tissue massage
              and therapeutic bodywork. Relieve muscle tension, ease fatigue,
              and recharge in a private, respectful space — by appointment only.
            </p>

            <div className="hero-ctas">
              <BookButton plan="single" className="btn btn-primary">
                <CalendarIcon size={17} />
                <span>Book a Session</span>
              </BookButton>
              <a href="#memberships" className="btn btn-outline">
                <UsersIcon size={17} />
                <span>Join The Revival Membership</span>
              </a>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <MapPinIcon size={16} />
                <span>Above Barbaros Barbershop, 320 Edgar St</span>
              </span>
              <span className="hero-meta-item">
                <ShieldIcon size={16} />
                <span>{SITE_CONFIG.motto}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 2: CHOOSE YOUR BOOKING OPTION (Single vs Membership)
       * ================================================================= */}
      <section id="booking" className="section" aria-labelledby="booking-heading">
        <div className="container">
          <div className="section-heading reveal">
            <h2
              id="booking-heading"
              className="section-title section-title-decorated"
            >
              Choose Your Booking Option
            </h2>
            <p className="section-subtitle">
              Book a flexible one-off deep tissue session or lock in a reserved
              weekly, fortnightly, or monthly recovery ritual.
            </p>
          </div>

          <div className="booking-options-grid">
            {/* Option A: Single Session */}
            <article className="option-card reveal">
              <div className="option-card-media">
                <picture>
                  <source
                    srcSet="/images/card-single-session.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/card-single-session.jpg"
                    alt="Leather-bound appointment planner and brass pen on dark walnut wood"
                    width={640}
                    height={420}
                    loading="lazy"
                    decoding="async"
                    className="option-card-img"
                  />
                </picture>
              </div>
              <div className="option-card-body">
                <div>
                  <h3 className="option-card-title">
                    {SITE_CONFIG.singleSession.name}
                  </h3>
                  <p className="option-card-subtitle">
                    {SITE_CONFIG.singleSession.subtitle}
                  </p>
                  <p className="option-card-price">
                    {formatAud(SITE_CONFIG.singleSession.price)} AUD per session
                  </p>
                  <ul className="check-list" style={{ marginTop: 14 }}>
                    {SITE_CONFIG.singleSession.features.map((feat) => (
                      <li key={feat}>
                        <CheckIcon className="check-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <BookButton plan="single" className="btn btn-primary btn-full">
                  <span>{SITE_CONFIG.singleSession.ctaLabel}</span>
                  <ArrowRightIcon />
                </BookButton>
              </div>
            </article>

            {/* Option B: The Revival Membership */}
            <article className="option-card reveal">
              <div className="option-card-media">
                <picture>
                  <source
                    srcSet="/images/card-membership.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/card-membership.jpg"
                    alt="Antique brass ring, folded dark charcoal spa towels, and amber oil bottle"
                    width={640}
                    height={420}
                    loading="lazy"
                    decoding="async"
                    className="option-card-img"
                  />
                </picture>
              </div>
              <div className="option-card-body">
                <div>
                  <h3 className="option-card-title">The Revival Membership</h3>
                  <p className="option-card-subtitle">
                    Ongoing care · Priority access · Exclusive benefits
                  </p>
                  <p className="option-card-price">
                    From $135.00 AUD / session · Save up to 10%
                  </p>
                  <ul className="check-list" style={{ marginTop: 14 }}>
                    <li>
                      <CheckIcon className="check-icon" />
                      <span>
                        Secure a regular appointment (weekly, fortnightly or
                        monthly)
                      </span>
                    </li>
                    <li>
                      <CheckIcon className="check-icon" />
                      <span>Exclusive member benefits and loyalty rewards</span>
                    </li>
                    <li>
                      <CheckIcon className="check-icon" />
                      <span>Priority booking and flexible rescheduling</span>
                    </li>
                    <li>
                      <CheckIcon className="check-icon" />
                      <span>$100 refundable holding deposit</span>
                    </li>
                  </ul>
                </div>
                <a href="#memberships" className="btn btn-outline btn-full">
                  <span>Explore Memberships</span>
                  <ArrowRightIcon />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 3: MEMBERSHIP OPTIONS (3 Exact Tiers + Benefits Panel)
       * ================================================================= */}
      <section
        id="memberships"
        className="section section-alt"
        aria-labelledby="memberships-heading"
      >
        <div className="container">
          <div className="section-heading reveal">
            <p className="section-eyebrow">The Revival Membership</p>
            <h2
              id="memberships-heading"
              className="section-title section-title-decorated"
            >
              Membership Options
            </h2>
            <p className="section-subtitle">
              Consistent recovery delivers lasting results. Choose your cadence
              and protect your regular appointment slot inside the Chamber.
            </p>
          </div>

          <div className="memberships-layout">
            {SITE_CONFIG.memberships.map((tier) => (
              <article
                key={tier.id}
                className={`tier-card reveal${
                  tier.popular ? " tier-card-popular" : ""
                }`}
              >
                {tier.popular && (
                  <span className="tier-ribbon">Most Popular</span>
                )}

                <div>
                  <div className="tier-header">
                    <p className="tier-kicker">
                      <CalendarIcon size={14} />
                      <span>{tier.discountBadge}</span>
                    </p>
                    <h3 className="tier-name">{tier.name}</h3>
                    <p className="tier-cadence">{tier.cadenceLabel}</p>

                    <div className="tier-price-row">
                      <span className="tier-price">
                        {formatAud(tier.pricePerSession)}
                      </span>
                      <span className="tier-per">per session</span>
                    </div>

                    <div className="tier-deposit-box">
                      <div className="tier-deposit-line">
                        <span>Refundable holding deposit</span>
                        <strong>{formatAud(tier.deposit)}</strong>
                      </div>
                      <div className="tier-deposit-line">
                        <span>Initial payment (deposit + 1st)</span>
                        <strong>{formatAud(tier.initialPayment)}</strong>
                      </div>
                    </div>
                    <p className="tier-billing-note">
                      Subsequent payments automatically charged{" "}
                      {tier.billingCycle}.
                    </p>
                  </div>

                  <ul className="check-list">
                    {tier.perks.map((perk) => (
                      <li key={perk}>
                        <CheckIcon className="check-icon" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tier-footer">
                  <BookButton
                    plan={tier.id}
                    className={`btn btn-full ${
                      tier.popular ? "btn-primary" : "btn-outline"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRightIcon />
                  </BookButton>
                </div>
              </article>
            ))}

            {/* Right Panel: Member Benefits at a Glance */}
            <aside
              className="benefits-panel reveal"
              aria-labelledby="benefits-glance-title"
            >
              <h3 id="benefits-glance-title" className="benefits-panel-title">
                Member Benefits
                <br />
                At a Glance
              </h3>
              <ul className="benefits-glance-list">
                {SITE_CONFIG.memberBenefitsGlance.map((item, idx) => (
                  <li key={item}>
                    <span className="benefit-icon-badge" aria-hidden="true">
                      {benefitIcons[idx % benefitIcons.length]}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: 24,
                  paddingTop: 18,
                  borderTop: "1px solid rgba(217, 168, 108, 0.18)",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-muted)",
                    marginBottom: 12,
                    lineHeight: 1.5,
                  }}
                >
                  $100 refundable holding deposit secures your dedicated
                  recurring time slot.
                </p>
                <BookButton plan="intensive" className="btn btn-outline btn-full btn-sm">
                  <span>Join Now</span>
                  <ArrowRightIcon size={14} />
                </BookButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 4: HOW IT WORKS + BOOKING & CANCELLATION POLICY
       * ================================================================= */}
      <section id="how-it-works" className="section" aria-label="Process and policy">
        <div className="container">
          <div className="split-grid">
            {/* Left: 4-Step Flow */}
            <div className="reveal">
              <h2 className="panel-heading">How It Works</h2>
              <ol className="steps-grid">
                {SITE_CONFIG.howItWorks.map((item, idx) => (
                  <li key={item.step} className="step-card">
                    <div className="step-icon-circle" aria-hidden="true">
                      {stepIcons[idx]}
                    </div>
                    <h3 className="step-title">
                      {idx + 1}. {item.title}
                    </h3>
                    <p className="step-desc">{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: Cancellation Policy */}
            <div id="policy" className="policy-box reveal">
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <span
                  className="benefit-icon-badge"
                  aria-hidden="true"
                  style={{ marginTop: 2 }}
                >
                  <ClockIcon size={18} />
                </span>
                <h2 className="panel-heading" style={{ marginBottom: 0 }}>
                  Booking &amp; Cancellation Policy
                </h2>
              </div>
              <ul className="policy-list">
                {SITE_CONFIG.cancellationPolicy.map((item) => (
                  <li key={item.label} className="policy-item">
                    <CheckIcon className="check-icon" />
                    <p>
                      <strong>{item.label}</strong> — {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 5: MASSAGE THERAPY & ABOUT THE SANCTUARY (GEO / E-E-A-T)
       * ================================================================= */}
      <section
        id="therapy"
        className="section section-alt"
        aria-labelledby="therapy-heading"
      >
        <div className="container">
          <div id="about" className="about-grid">
            <div className="about-media-frame reveal">
              <picture>
                <source
                  srcSet="/images/therapy-detail-sm.webp 640w, /images/therapy-detail.webp 900w"
                  sizes="(max-width: 899px) 92vw, 520px"
                  type="image/webp"
                />
                <img
                  src="/images/therapy-detail.jpg"
                  alt="Warm basalt stones, frosted amber massage oil bottle, waffle towel, and glowing bronze candle lantern"
                  width={900}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="about-media-img"
                />
              </picture>
            </div>

            <div className="about-copy reveal">
              <p className="section-eyebrow" style={{ marginBottom: 10 }}>
                {SITE_CONFIG.tagline}
              </p>
              <h2 id="therapy-heading" className="section-title" style={{ marginBottom: 18 }}>
                Restore. Recover. Revive.
              </h2>
              <div id="about-summary">
                <p>
                  Welcome to <strong>{SITE_CONFIG.brandName}</strong>, a
                  dedicated men-only massage and bodywork sanctuary in Condell
                  Park designed to help men relax, recover, and recharge.
                  Specialising in full-body deep tissue and therapeutic
                  bodywork, we focus on relieving muscle tension, easing
                  tightness, and supporting physical recovery from head to toe.
                </p>
                <p>
                  Whether you are dealing with everyday stress, physical
                  fatigue, training soreness, or simply need quiet time to
                  unwind, this is your space to reset. More than just a massage,
                  it is an opportunity to prioritise your wellbeing and
                  reconnect with yourself in a comfortable, respectful, and
                  private environment.
                </p>
              </div>
              <div className="sanctuary-callout">
                <strong>Now located in Condell Park</strong> — above Barbaros
                Barbershop, 320 Edgar Street. Strictly for men. By appointment
                only.
              </div>
              <div style={{ marginTop: 24 }}>
                <BookButton plan="single" className="btn btn-primary">
                  <CalendarIcon size={17} />
                  <span>Secure Your Appointment</span>
                </BookButton>
              </div>
            </div>
          </div>

          {/* 4 Therapy Focus Cards */}
          <div className="therapy-cards-grid" style={{ marginTop: 48 }}>
            {SITE_CONFIG.therapyFocus.map((card) => (
              <article key={card.title} className="therapy-card reveal">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 6: FAQ (AEO Featured Snippets + Voice Search + FAQPage Schema)
       * ================================================================= */}
      <section id="faq" className="section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="section-eyebrow">Quick Answers</p>
            <h2
              id="faq-heading"
              className="section-title section-title-decorated"
            >
              Frequently Asked Questions
            </h2>
            <p className="section-subtitle">
              Straightforward answers on our Condell Park location, deep tissue
              treatments, memberships, holding deposit, and cancellation policy.
            </p>
          </div>

          <div className="faq-list">
            {SITE_CONFIG.faqs.map((faq, idx) => (
              <details
                key={faq.question}
                className="faq-item reveal"
                open={idx === 0}
              >
                <summary className="faq-summary">
                  <span>{faq.question}</span>
                  <ChevronDownIcon className="faq-chevron" />
                </summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * SECTION 7: LOCATION, CONTACT & SERVICE AREAS (Local SEO)
       * ================================================================= */}
      <section
        id="contact"
        className="section section-alt"
        aria-labelledby="contact-heading"
      >
        <div className="container">
          <div className="contact-grid">
            {/* Left: Direct Location & Instagram Card */}
            <div className="contact-card reveal">
              <p className="section-eyebrow" style={{ marginBottom: 8 }}>
                Condell Park, Sydney
              </p>
              <h2 id="contact-heading" className="section-title">
                Find The Chamber
              </h2>

              <ul className="contact-list">
                <li className="contact-row">
                  <span className="contact-icon" aria-hidden="true">
                    <MapPinIcon />
                  </span>
                  <div>
                    <p className="contact-label">Address</p>
                    <p className="contact-value">
                      <a
                        href={SITE_CONFIG.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {SITE_CONFIG.address.landmark}
                        <br />
                        {SITE_CONFIG.address.street},{" "}
                        {SITE_CONFIG.address.suburb} {SITE_CONFIG.address.state}{" "}
                        {SITE_CONFIG.address.postcode}
                      </a>
                    </p>
                  </div>
                </li>

                <li className="contact-row">
                  <span className="contact-icon" aria-hidden="true">
                    <ClockIcon size={18} />
                  </span>
                  <div>
                    <p className="contact-label">Appointments</p>
                    <p className="contact-value">
                      Strictly for men · {SITE_CONFIG.openingHoursText}. Book
                      ahead online to secure your preferred day and time.
                    </p>
                  </div>
                </li>

                <li className="contact-row">
                  <span className="contact-icon" aria-hidden="true">
                    <InstagramIcon />
                  </span>
                  <div>
                    <p className="contact-label">Instagram</p>
                    <p className="contact-value">
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {SITE_CONFIG.instagramHandle}
                      </a>
                    </p>
                  </div>
                </li>
              </ul>

              <div className="hero-ctas" style={{ marginTop: 8 }}>
                <BookButton plan="single" className="btn btn-primary">
                  <CalendarIcon size={17} />
                  <span>Book Online</span>
                </BookButton>
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <MapPinIcon size={17} />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            {/* Right: Local SEO Suburbs Served + Final CTA */}
            <div className="contact-card reveal" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24 }}>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.65rem",
                    color: "var(--gold-bright)",
                    marginBottom: 10,
                  }}
                >
                  Serving Men Across South-West Sydney
                </h3>
                <p
                  style={{
                    fontSize: "0.94rem",
                    lineHeight: 1.68,
                    color: "var(--text-secondary)",
                  }}
                >
                  Conveniently situated on Edgar Street in Condell Park, just
                  minutes from Bankstown and surrounding Canterbury-Bankstown
                  suburbs.
                </p>
                <ul className="area-tags" aria-label="Nearby suburbs served">
                  {SITE_CONFIG.serviceAreas.map((suburb) => (
                    <li key={suburb} className="area-tag">
                      {suburb}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  padding: "20px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-subtle)",
                  background: "rgba(9, 7, 5, 0.55)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.28rem",
                    color: "var(--gold-bright)",
                    marginBottom: 6,
                  }}
                >
                  Ready to Reset?
                </p>
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                    marginBottom: 14,
                  }}
                >
                  Follow {SITE_CONFIG.instagramHandle} for availability updates,
                  recovery notes, and sanctuary highlights.
                </p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-full btn-sm"
                >
                  <InstagramIcon size={16} />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
