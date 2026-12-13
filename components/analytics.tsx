import Script from "next/script";
import { UMAMI_DOMAINS, UMAMI_WEBSITE_ID } from "@/lib/analytics";

/** The Umami tracker (cookieless, about 2 KB), loaded after the page is interactive from our own /stats path.
 *  Respects Do Not Track, drops query strings from page URLs, and reports only from the production hostname. */
export function Analytics({ nonce }: { nonce?: string }) {
  if (!UMAMI_WEBSITE_ID) return null;
  return (
    <Script
      src="/stats/script.js"
      strategy="afterInteractive"
      nonce={nonce}
      data-website-id={UMAMI_WEBSITE_ID}
      data-host-url="/stats"
      data-domains={UMAMI_DOMAINS}
      data-do-not-track="true"
      data-exclude-search="true"
    />
  );
}
