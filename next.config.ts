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
  // The pictures of the password-protected page are read from private/work/ at request time, so the function
  // that serves them has to ship those files (they are not imported anywhere, so tracing cannot see them).
  outputFileTracingIncludes: {
    "/work/farmacare-design-system/open/img/[file]": ["./private/work/**/*"],
  },
  // Umami Cloud through our own origin (lib/analytics.ts): the tracker script here, the collect endpoint in
  // app/stats/api/send/route.ts (it has to pass the visitor's address on).
  async rewrites() {
    return [{ source: "/stats/script.js", destination: "https://cloud.umami.is/script.js" }];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // The password-protected page: never in search results, never kept by a shared cache. (Its pictures set
      // their own private cache in their route; the page itself also renders only for a visitor with the cookie.)
      {
        source: "/work/farmacare-design-system/open",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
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
