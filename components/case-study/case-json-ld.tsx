import {
  BRI_CASE_DAY2_IMAGE,
  BRI_CASE_HERO_IMAGE,
  BRI_CASE_OG_IMAGE,
  BRI_CASE_PATH,
  briCase as c,
} from "@/lib/bri-case-study";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const page = `${SITE_URL}${BRI_CASE_PATH}`;
const personId = `${SITE_URL}/#person`;

// One graph for the case study: an Article by the Person about the program (dates and place as the page
// states them), the two photos, and the breadcrumb back to the home page's stories.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${page}#article`,
      headline: c.hero.title,
      description: c.meta.description,
      abstract: c.hero.lede,
      url: page,
      mainEntityOfPage: { "@type": "WebPage", "@id": page },
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@type": "Person", "@id": personId, name: PERSON_NAME, url: `${SITE_URL}/` },
      publisher: { "@id": personId },
      image: [`${SITE_URL}${BRI_CASE_OG_IMAGE}`],
      articleSection: "Teaching and facilitation",
      about: {
        "@type": "Event",
        name: "BRI Vibe Coding Challenge",
        startDate: "2026-10-29",
        endDate: "2026-10-31",
        location: { "@type": "Place", name: "Bali" },
      },
      hasPart: [
        {
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}${BRI_CASE_HERO_IMAGE}-1800.webp`,
          encodingFormat: "image/webp",
          width: 1800,
          height: 771,
          description: c.hero.imageAlt,
        },
        {
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}${BRI_CASE_DAY2_IMAGE}-800.webp`,
          encodingFormat: "image/webp",
          width: 800,
          height: 533,
          description: c.role.photoAlt,
          caption: c.role.photoCaption,
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Mentoring stories",
          item: `${SITE_URL}/#stories`,
        },
        { "@type": "ListItem", position: 3, name: c.hero.title, item: page },
      ],
    },
  ],
};

// application/ld+json is a data block, so the strict CSP does not apply to it.
export function CaseJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
