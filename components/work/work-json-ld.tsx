import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  WORK_LEDE,
  WORK_META_TITLE,
  WORK_PAGE_TITLE,
  WORK_PATH,
  workCover,
  workUrl,
  type WorkProject,
} from "@/lib/work";

const page = `${SITE_URL}${WORK_PATH}`;

/** /work as a CollectionPage by the Person, listing the published projects in gallery order, and the
 *  breadcrumb back to the home page. */
export function WorkJsonLd({ projects }: { projects: WorkProject[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${page}#page`,
        url: page,
        name: WORK_META_TITLE,
        headline: WORK_PAGE_TITLE,
        description: WORK_LEDE,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
          url: `${SITE_URL}/`,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((p, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: workUrl(p),
            name: p.title,
            image: `${SITE_URL}${workCover(p.art, "16x9")}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: WORK_PAGE_TITLE, item: page },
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
