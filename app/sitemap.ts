import type { MetadataRoute } from "next";
import { BRI_CASE_PATH, BRI_CASE_PUBLISHED, briPhotos } from "@/lib/bri-case-study";
import {
  GEMASTIK_CASE_PATH,
  GEMASTIK_CASE_PUBLISHED,
  gemastikPhotos,
} from "@/lib/gemastik-case-study";
import { SAMSUNG_CASE_PATH, SAMSUNG_CASE_PUBLISHED, samsungPhotos } from "@/lib/samsung-case-study";
import { DS_FRAMEWORK_PATH } from "@/lib/farmacare-pages";
import lastChanged from "@/lib/last-changed.json";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import { deckCover, deckUrl, slideDecks, slideImage } from "@/lib/slide-decks";
import { publishedWork, WORK_PATH, workCover, workUrl } from "@/lib/work";

/** The day the words of a page last changed (docs/tools/last-changed.mjs). It used to be the day of the deploy, for every
 *  page, and Google stops listening to dates that are not true. */
const changed: Partial<Record<string, string>> = lastChanged;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Omit<MetadataRoute.Sitemap[number], "lastModified">[] = [
    {
      url: `${SITE_URL}/`,
      // The page's own picture alone. This used to list the talk posters, and Google showed one beside the result.
      images: [`${SITE_URL}${OG_IMAGE.url}`],
    },
    // /work is there only when at least one project is published.
    ...(publishedWork().length
      ? [
          {
            url: `${SITE_URL}${WORK_PATH}`,
            images: publishedWork().map((p) => `${SITE_URL}${workCover(p.art, "16x9")}`),
          },
        ]
      : []),
    // The project pages. Not listed: the password-protected page. The framework page behind it is open and listed.
    ...publishedWork()
      .filter((p) => p.kind === "case")
      .map((p) => ({
        url: workUrl(p),
        images: [`${SITE_URL}${workCover(p.art, "16x9")}`],
      })),
    {
      url: `${SITE_URL}${DS_FRAMEWORK_PATH}`,
      images: [`${SITE_URL}/assets/work/design-system-framework-cover-16x9-1920.webp`],
    },
    // The case study stays out until it is published (see BRI_CASE_PUBLISHED).
    ...(BRI_CASE_PUBLISHED
      ? [
          {
            url: `${SITE_URL}${BRI_CASE_PATH}`,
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
            images: samsungPhotos.map(
              (photo) => `${SITE_URL}/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
            ),
          },
        ]
      : []),
    // The slide decks: the cover and every slide, for image search.
    ...slideDecks.map((deck) => ({
      url: deckUrl(deck),
      images: [deckCover(deck), ...deck.alts.map((_, i) => slideImage(deck, i + 1))].map(
        (src) => `${SITE_URL}${src}`,
      ),
    })),
  ];
  return pages.map((page) => ({ ...page, lastModified: changed[new URL(page.url).pathname] }));
}
