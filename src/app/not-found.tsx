import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { BookButton } from "@/components/BookButton";
import { CalendarIcon } from "@/components/Icons";

/**
 * Custom 404 page — compiled directly to `out/404.html` by Next.js static export
 * and served automatically by Cloudflare Pages (`not_found_handling: "404-page"`).
 */
export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: `The page you requested could not be found on ${SITE_CONFIG.brandName}. Return home or book a session in Condell Park, Sydney.`,
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="not-found-wrap">
      <div className="container">
        <div
          style={{
            maxWidth: 560,
            marginInline: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <p className="section-eyebrow">Sanctuary Notice</p>
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)",
              color: "var(--gold-bright)",
              lineHeight: 1.2,
            }}
          >
            This Room Could Not Be Found
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-secondary)",
              lineHeight: 1.65,
              maxWidth: 460,
            }}
          >
            The page you are looking for may have moved or no longer exists.
            Return to the main sanctuary or reserve your next deep tissue
            session in Condell Park.
          </p>
          <div className="hero-ctas" style={{ justifyContent: "center", marginTop: 12 }}>
            <Link href="/" className="btn btn-outline">
              ← Return Home
            </Link>
            <BookButton plan="single" className="btn btn-primary">
              <CalendarIcon size={17} />
              <span>Book a Session</span>
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
