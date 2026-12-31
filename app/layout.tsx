import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Analytics } from "@/components/analytics";
import { IconSprite } from "@/components/icon-sprite";
import { SEASON } from "@/lib/season";
import { SeasonGuest } from "@/components/season";
import {
  OG_IMAGE,
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    // ?v= busts browsers' long-lived favicon caches when the artwork changes; bump it then.
    icon: [
      // first, because Google Search reads the first icon: opaque 192px (a multiple of 48, which it asks for) that reads
      // on any background. Browsers pick the 32px light or dark one below for their tabs.
      { url: "/assets/favicon/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/assets/favicon/favicon-light.png?v=2", media: "(prefers-color-scheme: light)" },
      { url: "/assets/favicon/favicon-dark.png?v=2", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/assets/favicon/apple-touch-icon.png?v=2",
  },
};

// Full screen on a phone: `viewport-fit=cover` lets the page fill the whole display, notch sides included (without it Safari
// letterboxes the page in landscape with black bars); the content keeps clear of the notch and the home indicator through
// `env(safe-area-inset-*)` in globals.css. The page is white, so the status bar and the toolbars take white too.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading headers opts the page into per-request rendering, which is what lets
  // Next.js attach the CSP nonce from proxy.ts to its scripts.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/fonts/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body data-season={SEASON}>
        <IconSprite />
        {children}
        <SeasonGuest />
        <Analytics nonce={nonce} />
      </body>
    </html>
  );
}
