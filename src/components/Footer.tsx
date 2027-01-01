import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { InstagramIcon, MapPinIcon } from "./Icons";

/**
 * Global footer with consistent NAP (Name, Address, Phone/Social),
 * quick links, Privacy Policy, and AI discovery pointers.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Summary */}
          <div>
            <Link href="/" className="brand-lockup">
              <img
                src="/images/taj-logo-sm.webp"
                alt=""
                width={48}
                height={48}
                className="brand-logo-img"
                loading="lazy"
                decoding="async"
              />
              <span className="brand-wordmark">
                <span className="brand-wordmark-top">The</span>
                <span className="brand-wordmark-main">Men&rsquo;s Revival</span>
                <span className="brand-wordmark-sub">Chamber</span>
              </span>
            </Link>
            <p
              style={{
                marginTop: 16,
                maxWidth: 360,
                fontSize: "0.92rem",
                lineHeight: 1.65,
                color: "var(--text-secondary)",
              }}
            >
              Dedicated men-only full-body deep tissue massage and therapeutic
              bodywork in Condell Park, Sydney. Strictly for men. By appointment
              only.
            </p>
            <p
              style={{
                marginTop: 12,
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "1.08rem",
                color: "var(--gold-bright)",
              }}
            >
              {SITE_CONFIG.motto}
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-links">
              <li>
                <Link href="/#booking">Single Session Booking</Link>
              </li>
              <li>
                <Link href="/#memberships">The Revival Membership</Link>
              </li>
              <li>
                <Link href="/#therapy">Massage Therapy</Link>
              </li>
              <li>
                <Link href="/#policy">Cancellation Policy</Link>
              </li>
              <li>
                <Link href="/#faq">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/privacy-policy/">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Visit & Connect */}
          <div>
            <h2 className="footer-heading">Visit &amp; Connect</h2>
            <ul className="footer-links">
              <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <MapPinIcon size={17} className="check-icon" />
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_CONFIG.address.landmark}, {SITE_CONFIG.address.street},{" "}
                  {SITE_CONFIG.address.suburb} {SITE_CONFIG.address.state}{" "}
                  {SITE_CONFIG.address.postcode}
                </a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <InstagramIcon size={17} className="check-icon" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </li>
              {SITE_CONFIG.phone && (
                <li>
                  <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}>
                    {SITE_CONFIG.phone}
                  </a>
                </li>
              )}
              {SITE_CONFIG.email && (
                <li>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </li>
              )}
              <li style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                {SITE_CONFIG.openingHoursText}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="footer-bottom">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. All rights reserved.
            {SITE_CONFIG.abn ? ` ABN ${SITE_CONFIG.abn}.` : ""}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            <Link href="/privacy-policy/" className="nav-link" style={{ paddingBlock: 0 }}>
              Privacy Policy
            </Link>
            <a href="/sitemap.xml" className="nav-link" style={{ paddingBlock: 0 }}>
              Sitemap
            </a>
            <a href="/llms.txt" className="nav-link" style={{ paddingBlock: 0 }}>
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
