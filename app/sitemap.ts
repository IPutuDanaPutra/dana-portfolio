import type { MetadataRoute } from "next";
import {
  BRI_CASE_DAY2_IMAGE,
  BRI_CASE_HERO_IMAGE,
  BRI_CASE_PATH,
  BRI_CASE_PUBLISHED,
} from "@/lib/bri-case-study";
import { speaking } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      // Evaluated at build, and every content change is a deploy, so this is the real last change.
      lastModified: new Date(),
      // The posters on the page, for image search.
      images: speaking.map((poster) => `${SITE_URL}/assets/speaking/${poster.slug}-512.webp`),
    },
    // The case study stays out until it is published (see BRI_CASE_PUBLISHED).
    ...(BRI_CASE_PUBLISHED
      ? [
          {
            url: `${SITE_URL}${BRI_CASE_PATH}`,
            lastModified: new Date(),
            images: [
              `${SITE_URL}${BRI_CASE_HERO_IMAGE}-1800.webp`,
              `${SITE_URL}${BRI_CASE_DAY2_IMAGE}-800.webp`,
            ],
          },
        ]
      : []),
  ];
}
