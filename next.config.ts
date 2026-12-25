import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static pages and partial prerendering rule out per-request nonces, so inline scripts are allowed by
// 'unsafe-inline' (the Next.js "without nonces" setup). React only needs eval for dev error overlays.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Older browsers that ignore frame-ancestors
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

// Thirty days for photos and brand files in /public. Not "immutable": these names carry no content hash,
// so a replaced photo must still refresh. Hashed build files under /_next/static are immutable already.
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const mediaCache = `public, max-age=${THIRTY_DAYS}, stale-while-revalidate=${60 * 60 * 24 * 7}`;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The WordPress site served every page with a trailing slash; keep those URLs.
  trailingSlash: true,
  // Do not advertise the framework in responses
  poweredByHeader: false,
  // Never expose client-side production source maps
  productionBrowserSourceMaps: false,
  images: {
    qualities: [75, 85],
    // Optimised images are cached for as long as the originals
    minimumCacheTTL: THIRTY_DAYS,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: mediaCache }] },
    ];
  },
  async rewrites() {
    // RFC 9116 asks for /.well-known/security.txt and allows the root path as a fallback
    return [{ source: "/security.txt", destination: "/.well-known/security.txt" }];
  },
  async redirects() {
    // Old WordPress paths that never had a page of their own on the new site
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/category/:path*", destination: "/", permanent: true },
      { source: "/product", destination: "/products/", permanent: true },
      { source: "/product/:slug", destination: "/products/:slug/", permanent: true },
    ];
  },
};

export default nextConfig;
