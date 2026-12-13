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
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default config;
