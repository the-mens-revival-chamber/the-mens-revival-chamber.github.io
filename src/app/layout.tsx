import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { BookingProvider } from "@/components/BookingContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBookBar } from "@/components/MobileBookBar";
import { RevealObserver } from "@/components/RevealObserver";

/**
 * Self-hosted variable WOFF2 fonts via `next/font/local` — bundled directly into
 * the static build with zero external network round-trips, zero build flakiness,
 * `display: "swap"`, and zero Cumulative Layout Shift (CLS).
 */
const cormorant = localFont({
  src: [
    {
      path: "../fonts/cormorant-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../fonts/cormorant-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = localFont({
  src: [
    {
      path: "../fonts/inter-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0907",
  colorScheme: "dark",
};

/**
 * Global SEO, Open Graph, Twitter Card, Canonical, Icon & Robots Metadata.
 * Page-level routes can override title, description, and canonical cleanly.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seo.title,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.seo.description,
  keywords: SITE_CONFIG.seo.keywords,
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  category: "Health & Wellness",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: `${SITE_CONFIG.siteUrl}/`,
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Men's Revival Chamber — dark luxury men-only massage sanctuary in Condell Park, Sydney",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        {/* AI/LLM discovery pointer for GEO & AIO crawlers */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Summary" />
        {/* Preload responsive LCP hero sanctuary image for instantaneous first paint */}
        <link
          rel="preload"
          as="image"
          href="/images/hero-sanctuary-mobile.webp"
          type="image/webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-sanctuary.webp"
          type="image/webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      </head>
      <body>
        {/* Skip-to-content accessibility link (WCAG 2.2) */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <BookingProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileBookBar />
        </BookingProvider>

        {/* Progressive entrance observer (never hides content without JS) */}
        <RevealObserver />
      </body>
    </html>
  );
}
