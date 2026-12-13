import { UMAMI_WEBSITE_ID } from "@/lib/analytics";

// Umami's collect endpoint, through our own origin (see lib/analytics.ts). A plain rewrite made Umami see
// Vercel's address as the visitor, so every visit counted as the server's country (Singapore). Here the
// visitor's address and browser string go along in the payload, which Umami uses instead of the connection's.
export const runtime = "edge";

const UPSTREAM = "https://gateway.umami.is/api/send";
const MAX_BYTES = 8_000;

export async function POST(request: Request) {
  const text = await request.text();
  if (!UMAMI_WEBSITE_ID || text.length > MAX_BYTES) return new Response(null, { status: 400 });
  let body: { type?: unknown; payload?: Record<string, unknown> };
  try {
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  // Only our own website's events: this is not an open relay to any Umami site.
  if (!body.payload || body.payload.website !== UMAMI_WEBSITE_ID) {
    return new Response(null, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const userAgent = request.headers.get("user-agent");
  if (ip) body.payload.ip = ip;
  if (userAgent) body.payload.userAgent = userAgent;

  const cache = request.headers.get("x-umami-cache");
  const upstream = await fetch(UPSTREAM, {
    method: "POST",
    headers: { "content-type": "application/json", ...(cache ? { "x-umami-cache": cache } : {}) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5_000),
  }).catch(() => null);
  if (!upstream) return new Response(null, { status: 502 });

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
