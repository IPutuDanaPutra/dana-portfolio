import { NextRequest, NextResponse } from "next/server";

// Hash of GLASS_CSS in components/liquid-glass/glass-layer.tsx (the vendored Liquid Glass kit
// injects it as one <style> tag). `npm run check:csp` fails when a kit upgrade changes it.
const GLASS_CSS_HASH = "sha256-nDYEIMhJMg8GaCYb7EaHvvmnxELgeZ85U5B54Rd+tuY=";

// Per-request nonce keeps script-src free of 'unsafe-inline'. Next.js applies the nonce
// from the request's CSP header to its own inline and external scripts.
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    `style-src 'self' '${GLASS_CSS_HASH}'`,
    "font-src 'self'",
    "img-src 'self' data:", // the glass paints inline SVG icons through data: images
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [{ source: "/((?!_next/|assets/|.*\\..*).*)" }],
};
