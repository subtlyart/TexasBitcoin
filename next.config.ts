import type { NextConfig } from "next";

// Content Security Policy.
// - Next.js hydration + JSON-LD blocks are inline scripts, so 'unsafe-inline' is
//   required for script-src without a nonce (a nonce would force dynamic rendering
//   and defeat static prerendering). 'unsafe-eval' is deliberately NOT allowed.
// - Fonts are self-hosted via next/font, so no external font origins.
// - Vercel Analytics / Speed Insights load from va.vercel-scripts.com and post to
//   vitals.vercel-insights.com.
// - The only iframe source is the privacy-first youtube-nocookie embed.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "frame-src https://www.youtube-nocookie.com",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No remote images are used; keep the optimizer closed to third-party hosts.
    remotePatterns: [],
    dangerouslyAllowSVG: false,
  },
  async redirects() {
    return [
      { source: "/disclosures", destination: "/disclaimer", permanent: true },
      { source: "/history", destination: "/history-of-bitcoin-in-texas", permanent: true },
      // RFC 9116 § 3: the legacy root location may redirect to /.well-known/.
      { source: "/security.txt", destination: "/.well-known/security.txt", permanent: true },
      ...["", "/flyer"].map((suffix) => ({
        source: `/events/dfw${suffix}`, destination: `/events/dallas-fort-worth${suffix}`, permanent: true,
      })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: process.env.NODE_ENV === "production"
        ? [{ source: "/search-index.json", destination: "/generated-search-index.json" }]
        : [],
      afterFiles: [{ source: "/sources", destination: "/sources.html" }],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // The PDF is the print edition of the same HTML report.
      {
        source: "/reports/2026/texas-bitcoin-2026.pdf",
        headers: [{ key: "Link", value: '<https://texasbitcoin.com/texas-bitcoin-by-the-numbers-2026>; rel="canonical"' }],
      },
    ];
  },
};

export default nextConfig;
