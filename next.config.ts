import type { NextConfig } from "next";

// CSP is set per request in proxy.ts (it needs a nonce); the rest are static.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

const config: NextConfig = {
  poweredByHeader: false,
  // Umami Cloud through our own origin (lib/analytics.ts): the tracker script here, the collect endpoint in
  // app/stats/api/send/route.ts (it has to pass the visitor's address on).
  async rewrites() {
    return [{ source: "/stats/script.js", destination: "https://cloud.umami.is/script.js" }];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // Files in public/assets keep their names (not hashed), so they are cached for a week and refreshed in
      // the background after that, instead of being revalidated on every visit; the fonts never change.
      // Change a file's name (or add ?v=) when its content changes sooner than a week must show.
      {
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/assets/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default config;
