import { SITE_URL } from "@/lib/site";

/** Umami Cloud, served from this site's own /stats path (rewrites in next.config.ts), so the CSP and the
 *  "no external hosts" rule hold and ad blockers have no third-party host to match. Off until the website
 *  ID is set (in the host's environment, never in the repo). */
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
/** The tracker only reports from these hostnames, so previews and localhost never count. */
export const UMAMI_DOMAINS = process.env.NEXT_PUBLIC_UMAMI_DOMAINS ?? new URL(SITE_URL).hostname;

/** Props that make a click report an event. The only place that knows Umami's attribute names, so a
 *  different provider is a change here and in components/analytics.tsx. */
export function track(event: string, data: Record<string, string> = {}) {
  return {
    "data-umami-event": event,
    ...Object.fromEntries(
      Object.entries(data).map(([key, value]) => [`data-umami-event-${key}`, value]),
    ),
  };
}

/** A click that leaves the site: where to (host only, no paths or addresses) and which part of the page. */
export const outbound = (area: string, href: string, label?: string) =>
  track("outbound", {
    to: href.startsWith("mailto:") ? "email" : new URL(href).hostname,
    area,
    ...(label ? { label } : {}),
  });
