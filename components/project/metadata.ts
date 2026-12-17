import type { Metadata } from "next";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";

/** Metadata of a project page. `index: false` (the password-protected page) keeps it out of search results and caches. */
export function projectMetadata({
  title,
  description,
  path,
  index = true,
  image,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  /** Social picture: the file stem in public/assets/work/ (`<stem>-og-1200x630.jpg`) and what it shows. */
  image?: { stem: string; alt: string };
}): Metadata {
  const og = image ? `/assets/work/${image.stem}-og-1200x630.jpg` : undefined;
  const full = `${title} | ${PERSON_NAME}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    robots: index
      ? {
          index: true,
          follow: true,
          googleBot: { "max-image-preview": "large", "max-snippet": -1 },
        }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: full,
      description,
      url: path,
      locale: "en_US",
      ...(og && image ? { images: [{ url: og, width: 1200, height: 630, alt: image.alt }] } : {}),
    },
    twitter: {
      card: og ? "summary_large_image" : "summary",
      title: full,
      description,
      ...(og ? { images: [og] } : {}),
    },
  };
}
