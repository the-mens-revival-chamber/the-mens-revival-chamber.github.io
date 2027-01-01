import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildPrivacySchema } from "@/lib/schema";

/**
 * Privacy Policy page aligned with the Australian Privacy Principles (APPs)
 * under the Privacy Act 1988 (Cth).
 */
export const metadata: Metadata = {
  title: "Privacy Policy",
  // 154 characters
  description:
    "Privacy Policy for The Men's Revival Chamber in Condell Park, NSW. How we collect, protect, and use booking and payment data under Australian Privacy Law.",
  alternates: {
    canonical: "/privacy-policy/",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE_CONFIG.brandName,
    title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
    description:
      "How The Men's Revival Chamber handles personal, appointment, and payment information under the Australian Privacy Principles.",
    url: `${SITE_CONFIG.siteUrl}/privacy-policy/`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Men's Revival Chamber — dark luxury men-only massage sanctuary in Condell Park, Sydney",
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  const schema = buildPrivacySchema();
  const contactEmail = SITE_CONFIG.privacyEmail || SITE_CONFIG.email;

  return (
    <section className="legal-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container">
        <article className="legal-shell">
          <p className="section-eyebrow" style={{ marginBottom: 10 }}>
            Legal &amp; Trust
          </p>
          <h1>Privacy Policy</h1>
          <p className="legal-meta">
            Effective Date: {SITE_CONFIG.lastUpdated} · Applies to{" "}
            {SITE_CONFIG.brandName} ({SITE_CONFIG.address.full})
          </p>

          <p>
            <strong>{SITE_CONFIG.brandName}</strong> respects your privacy and
            is committed to safeguarding personal information in line with the{" "}
            <em>Australian Privacy Principles (APPs)</em> under the{" "}
            <em>Privacy Act 1988 (Cth)</em>. This policy explains what data we
            collect, why we collect it, how third-party booking and payment
            tools handle it, and how you can access or delete your records.
          </p>

          <h2>1. Information We Collect</h2>
          <ul>
            <li>
              <strong>Contact &amp; Booking Details:</strong> Name, phone
              number, email address, preferred appointment time, and selected
              service or Revival Membership tier.
            </li>
            <li>
              <strong>Treatment &amp; Wellbeing Notes:</strong> Voluntary notes
              you share regarding muscle tension, soreness, allergies, or
              physical comfort so your bodywork session can be tailored safely.
            </li>
            <li>
              <strong>Payment Metadata:</strong> Payment status, invoice ID,
              refundable holding deposit status, and subscription billing cycle
              processed via Stripe.{" "}
              <em>
                We never see, store, or process your full credit or debit card
                number on our website.
              </em>
            </li>
            <li>
              <strong>Essential Technical Logs:</strong> Standard edge server
              security logs managed by Cloudflare Pages (e.g. IP address,
              requested URL, timestamp) to protect the site from abuse and
              ensure reliable delivery.
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>Schedule, confirm, remind, and manage massage appointments.</li>
            <li>
              Process single-session payments, $100 refundable holding deposits,
              and recurring Revival Membership billing.
            </li>
            <li>
              Apply our 24-hour booking &amp; cancellation policy and member
              loyalty perks (such as birthday upgrades or session extensions).
            </li>
            <li>Respond to enquiries sent via email, phone, or Instagram DM.</li>
            <li>Meet Australian tax, accounting, and legal obligations.</li>
          </ul>

          <h2>3. Third-Party Services &amp; Data Processors</h2>
          <p>
            To keep your experience fast, private, and secure, we rely on trusted
            service providers:
          </p>
          <ul>
            <li>
              <strong>Cloudflare Pages:</strong> Hosts and delivers this static
              website over HTTPS with global edge security.
            </li>
            <li>
              <strong>Cal.com (when activated):</strong> Handles online
              appointment scheduling and confirmation reminders. The Cal.com
              embed only loads when you open the booking drawer.
            </li>
            <li>
              <strong>Stripe (when activated):</strong> Processes encrypted
              online payments, refundable holding deposits, and recurring
              membership subscriptions in compliance with PCI-DSS standards.
            </li>
            <li>
              <strong>Instagram (Meta):</strong> If you choose to contact or
              follow us on Instagram, your interaction is governed by Meta&rsquo;s
              privacy policy.
            </li>
          </ul>

          <h2>4. Cookies &amp; Analytics</h2>
          <p>
            This website does <strong>not</strong> run advertising pixels or
            third-party tracking cookies on initial page load. Opening the
            Cal.com booking drawer or following a Stripe Checkout link may set
            strictly necessary session cookies required to complete your booking
            and payment securely.
          </p>

          <h2>5. Storage, Security &amp; Retention</h2>
          <p>
            Personal details are kept only for as long as necessary to manage
            your appointments, membership, client care history, or statutory
            accounting records. We use HTTPS encryption, strong access controls,
            and reputable processors to protect information from misuse, loss,
            or unauthorised access.
          </p>

          <h2>6. Your Rights (Access &amp; Correction)</h2>
          <p>
            Under Australian privacy law, you may request access to the personal
            information we hold about you, ask for corrections, or request
            cancellation of marketing/reminder communications at any time.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            For any privacy questions, data requests, or complaints, contact{" "}
            {SITE_CONFIG.brandName} at:
          </p>
          <ul>
            <li>
              <strong>Location:</strong> {SITE_CONFIG.address.full}
            </li>
            {contactEmail ? (
              <li>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
            ) : (
              <li>
                <strong>Direct Message:</strong>{" "}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_CONFIG.instagramHandle} on Instagram
                </a>
                {/* TODO: Replace with dedicated privacy email in src/lib/site-config.ts */}
              </li>
            )}
          </ul>
          <p>
            If you are not satisfied with our response, you may contact the
            Office of the Australian Information Commissioner (OAIC) at{" "}
            <a
              href="https://www.oaic.gov.au"
              target="_blank"
              rel="noopener noreferrer"
            >
              oaic.gov.au
            </a>
            .
          </p>

          <div style={{ marginTop: 32 }}>
            <Link href="/" className="btn btn-outline">
              ← Return to Home
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
