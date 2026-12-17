import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import { WORK_PAGE_TITLE, WORK_PATH } from "@/lib/work";

/** A project page as a CreativeWork by the Person, with the breadcrumb Home > Products and systems > project.
 *  `unlisted` pages (the framework) leave out the breadcrumb's middle step: they are not part of the list. */
export function ProjectJsonLd({
  path,
  name,
  description,
  image,
  listed = true,
}: {
  path: string;
  name: string;
  description: string;
  /** Path of a picture of the project. */
  image: string;
  listed?: boolean;
}) {
  const url = `${SITE_URL}${path}`;
  const crumbs = [
    { name: SITE_NAME, item: `${SITE_URL}/` },
    ...(listed ? [{ name: WORK_PAGE_TITLE, item: `${SITE_URL}${WORK_PATH}` }] : []),
    { name, item: url },
  ];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#page`,
        url,
        name,
        headline: name,
        description,
        image: `${SITE_URL}${image}`,
        inLanguage: "en",
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: c.item,
        })),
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
