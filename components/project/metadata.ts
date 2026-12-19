import type { Metadata } from "next";
import { OG_IMAGE, PERSON_NAME, SITE_NAME } from "@/lib/site";

/** Metadata of a project page. `index: false` (the password-protected page) keeps it out of search results and caches. */
export function projectMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
