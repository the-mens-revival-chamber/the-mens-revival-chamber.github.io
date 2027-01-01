import type { NextConfig } from "next";
import path from "path";

/**
 * Next.js configuration for Cloudflare Pages static export.
 *
 * - `output: "export"` compiles every route to pure static HTML/CSS/JS inside `out/`.
 * - `trailingSlash: true` generates clean directory URLs (`/privacy-policy/index.html`)
 *   that match Cloudflare Pages, GitHub Pages, and canonical tags cleanly.
 * - `images.unoptimized: true` is required for static export; all images in `public/images/`
 *   are pre-compressed to WebP + resized PNG/JPG for maximum Lighthouse Performance (100).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    inlineCss: true,
  },
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
