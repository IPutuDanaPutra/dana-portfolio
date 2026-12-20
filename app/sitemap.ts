import type { MetadataRoute } from "next";
import { BRI_CASE_PATH, BRI_CASE_PUBLISHED, briPhotos } from "@/lib/bri-case-study";
import {
  GEMASTIK_CASE_PATH,
  GEMASTIK_CASE_PUBLISHED,
  gemastikPhotos,
} from "@/lib/gemastik-case-study";
import { SAMSUNG_CASE_PATH, SAMSUNG_CASE_PUBLISHED, samsungPhotos } from "@/lib/samsung-case-study";
import { speaking } from "@/lib/content";
import { DS_FRAMEWORK_PATH } from "@/lib/farmacare-pages";
import { SITE_URL } from "@/lib/site";
import { deckCover, deckUrl, slideDecks, slideImage } from "@/lib/slide-decks";
import { publishedWork, WORK_PATH, workCover, workUrl } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      // Evaluated at build, and every content change is a deploy, so this is the real last change.
      lastModified: new Date(),
      // The posters on the page, for image search.
      images: speaking.map((poster) => `${SITE_URL}/assets/speaking/${poster.slug}-512.webp`),
    },
    // /work is there only when at least one project is published.
    ...(publishedWork().length
      ? [
          {
            url: `${SITE_URL}${WORK_PATH}`,
            lastModified: new Date(),
            images: publishedWork().map((p) => `${SITE_URL}${workCover(p.art, "16x9")}`),
          },
        ]
      : []),
    // The project pages. Not listed: the password-protected page. The framework page behind it is open and listed.
    ...publishedWork()
      .filter((p) => p.kind === "case")
      .map((p) => ({
        url: workUrl(p),
        lastModified: new Date(),
        images: [`${SITE_URL}${workCover(p.art, "16x9")}`],
      })),
    {
      url: `${SITE_URL}${DS_FRAMEWORK_PATH}`,
      lastModified: new Date(),
      images: [`${SITE_URL}/assets/work/design-system-framework-cover-16x9-1920.webp`],
    },
    // The case study stays out until it is published (see BRI_CASE_PUBLISHED).
    ...(BRI_CASE_PUBLISHED
      ? [
          {
            url: `${SITE_URL}${BRI_CASE_PATH}`,
            lastModified: new Date(),
            images: briPhotos.map(
              (photo) => `${SITE_URL}/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
            ),
          },
        ]
      : []),
    // Same for the GEMASTIK case study.
    ...(GEMASTIK_CASE_PUBLISHED
      ? [
          {
            url: `${SITE_URL}${GEMASTIK_CASE_PATH}`,
            lastModified: new Date(),
            images: gemastikPhotos.map(
              (photo) => `${SITE_URL}/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
            ),
          },
        ]
      : []),
    // Same for the Samsung Solve for Tomorrow case study.
    ...(SAMSUNG_CASE_PUBLISHED
      ? [
          {
            url: `${SITE_URL}${SAMSUNG_CASE_PATH}`,
            lastModified: new Date(),
            images: samsungPhotos.map(
              (photo) => `${SITE_URL}/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
            ),
          },
        ]
      : []),
    // The slide decks: the cover and every slide, for image search.
    ...slideDecks.map((deck) => ({
      url: deckUrl(deck),
      lastModified: new Date(),
      images: [deckCover(deck), ...deck.alts.map((_, i) => slideImage(deck, i + 1))].map(
        (src) => `${SITE_URL}${src}`,
      ),
    })),
  ];
}
