import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

type CaseJsonLdProps = {
  /** Route of the page, e.g. "/mentoring/bri". */
  path: string;
  headline: string;
  description: string;
  /** The lede: a longer summary. */
  abstract: string;
  /** Link-preview picture, a site path. */
  image: string;
  /** The event the story is about, with only the facts the page states. */
  about: { name: string; startDate?: string; endDate?: string; place?: string };
  /** Organizations the story names (the people and the team stay unnamed). */
  mentions?: readonly string[];
  /** The day the page went live (YYYY-MM-DD). */
  published: string;
  /** Thank-you messages quoted on the page. `team` when the author is the team, not a person. */
  reviews?: readonly { text: string; author: string; team?: boolean }[];
  /** Pictures on the page, if any. */
  photos?: readonly { src: string; width: number; height: number; alt: string }[];
};

const personId = `${SITE_URL}/#person`;

// One graph per case study: an Article by the Person about the event (dates and place as the page states
// them), the photos if there are any, and the breadcrumb back to the home page's stories.
export function CaseJsonLd({
  path,
  headline,
  description,
  abstract,
  image,
  about,
  mentions,
  published,
  reviews,
  photos,
}: CaseJsonLdProps) {
  const page = `${SITE_URL}${path}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${page}#article`,
        headline,
        description,
        abstract,
        url: page,
        mainEntityOfPage: { "@type": "WebPage", "@id": page },
        inLanguage: "en",
        datePublished: published,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@type": "Person", "@id": personId, name: PERSON_NAME, url: `${SITE_URL}/` },
        publisher: { "@id": personId },
        image: [`${SITE_URL}${image}`],
        articleSection: "Teaching and facilitation",
        // A Thing with the dates and place on the article: `Event` is for events people can still attend, and Search
        // Console reported these past ones as incomplete.
        about: { "@type": "Thing", name: about.name },
        ...(about.startDate
          ? { temporalCoverage: [about.startDate, about.endDate].filter(Boolean).join("/") }
          : {}),
        ...(about.place ? { spatialCoverage: { "@type": "Place", name: about.place } } : {}),
        ...(mentions?.length
          ? { mentions: mentions.map((name) => ({ "@type": "Organization", name })) }
          : {}),
        ...(reviews?.length
          ? {
              // `Comment`, not `Review`: a review needs a rating, and these are thank-you messages
              comment: reviews.map((r) => ({
                "@type": "Comment",
                text: r.text,
                author: { "@type": r.team ? "Organization" : "Person", name: r.author },
              })),
            }
          : {}),
        ...(photos?.length
          ? {
              hasPart: photos.map((photo) => ({
                "@type": "ImageObject",
                contentUrl: `${SITE_URL}${photo.src}`,
                encodingFormat: "image/webp",
                width: photo.width,
                height: photo.height,
                description: photo.alt,
              })),
            }
          : {}),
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
          { "@type": "ListItem", position: 3, name: headline, item: page },
        ],
      },
    ],
  };

  // application/ld+json is a data block, so the strict CSP does not apply to it.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
