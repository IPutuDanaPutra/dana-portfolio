import { communities } from "@/lib/content";
import {
  ABOUT,
  FIGMA_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  PERSON_NAME,
  ROLES,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const home = `${SITE_URL}/`;
const personId = `${home}#person`;
const websiteId = `${home}#website`;

// One graph: the page is a ProfilePage about the Person, on a WebSite the Person publishes.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: home,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${home}#profile`,
      url: home,
      name: SITE_TITLE,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: PERSON_NAME,
      alternateName: SITE_NAME,
      url: home,
      image: `${SITE_URL}/assets/avatar/Center.webp`,
      jobTitle: [...ROLES],
      address: { "@type": "PostalAddress", addressRegion: "Bali", addressCountry: "ID" },
      description: ABOUT,
      knowsAbout: [
        "Product design",
        "Design systems",
        "DesignOps",
        "Design engineering",
        "AI-assisted design",
        "Design for regulated industries",
        "Design mentoring",
      ],
      sameAs: [LINKEDIN_URL, GITHUB_URL, MEDIUM_URL, FIGMA_URL],
    },
    // The communities the Person built and co-initiated (same data as the visible section).
    ...communities.map((c) => ({
      "@type": "Organization",
      "@id": `${home}#${c.href.split("/").filter(Boolean).pop()}`,
      name: c.title,
      description: c.description,
      url: c.href,
      image: `${SITE_URL}${c.photo?.src}`,
      sameAs: [c.href],
      areaServed: "Bali",
      founder: { "@id": personId },
    })),
  ],
};

// application/ld+json is a data block, so the strict CSP does not apply to it.
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
