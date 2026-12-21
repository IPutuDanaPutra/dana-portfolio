import { featuredWork, WORK_DESCRIPTION, WORK_TITLE, workCover, workUrl } from "@/lib/work";
import { BRI_CASE_PATH, BRI_CASE_PUBLISHED } from "@/lib/bri-case-study";
import { GEMASTIK_CASE_PATH, GEMASTIK_CASE_PUBLISHED } from "@/lib/gemastik-case-study";
import { SAMSUNG_CASE_PATH, SAMSUNG_CASE_PUBLISHED } from "@/lib/samsung-case-study";
import {
  captionText,
  communities,
  POSTER_HEIGHT,
  speaking,
  SPEAKING_DESCRIPTION,
  SPEAKING_TITLE,
  STORIES_DESCRIPTION,
  STORIES_TITLE,
  stories,
} from "@/lib/content";
import {
  deckCover,
  deckUrl,
  SLIDES_DESCRIPTION,
  SLIDES_TITLE,
  slideDecks,
} from "@/lib/slide-decks";
import {
  ABOUT,
  FIGMA_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  OG_IMAGE,
  PERSON_NAME,
  ROLES,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const home = `${SITE_URL}/`;
const personId = `${home}#person`;
const speakingId = `${home}#speaking`;
const storiesId = `${home}#stories`;
const slidesId = `${home}#slide-decks`;
const workId = `${home}#selected-work`;
const selectedWork = featuredWork(); // empty until two projects are published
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
      // Google picks the picture beside a result itself; this names the page's own (the poster ImageObjects below are
      // content of the speaking strip, not the page's picture).
      primaryImageOfPage: { "@id": `${home}#primary-image` },
      thumbnailUrl: `${SITE_URL}${OG_IMAGE.url}`,
      hasPart: [
        { "@id": speakingId },
        { "@id": storiesId },
        { "@id": slidesId },
        ...(selectedWork.length ? [{ "@id": workId }] : []),
        // the published case study (its Article is described on its own page)
        ...(BRI_CASE_PUBLISHED ? [{ "@id": `${SITE_URL}${BRI_CASE_PATH}#article` }] : []),
        ...(GEMASTIK_CASE_PUBLISHED ? [{ "@id": `${SITE_URL}${GEMASTIK_CASE_PATH}#article` }] : []),
        ...(SAMSUNG_CASE_PUBLISHED ? [{ "@id": `${SITE_URL}${SAMSUNG_CASE_PATH}#article` }] : []),
      ],
    },
    {
      "@type": "ImageObject",
      "@id": `${home}#primary-image`,
      url: `${SITE_URL}${OG_IMAGE.url}`,
      contentUrl: `${SITE_URL}${OG_IMAGE.url}`,
      encodingFormat: "image/jpeg",
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      caption: OG_IMAGE.alt,
    },
    {
      "@type": "Person",
      "@id": personId,
      name: PERSON_NAME,
      alternateName: ["Dana Putra", SITE_NAME], // the nickname and the domain's name: one person, so search and AI do not split it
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
    // The posters of the talks and classes in the visible "Where I've spoken and taught" strip: one
    // ImageObject each, named by what the poster prints (nothing is claimed beyond that).
    {
      "@type": "ItemList",
      "@id": speakingId,
      name: SPEAKING_TITLE,
      description: SPEAKING_DESCRIPTION,
      numberOfItems: speaking.length,
      itemListElement: speaking.map((poster, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ImageObject",
          "@id": `${home}#speaking-${poster.slug}`,
          contentUrl: `${SITE_URL}/assets/speaking/${poster.slug}-512.webp`,
          encodingFormat: "image/webp",
          width: poster.width * 2,
          height: POSTER_HEIGHT * 2,
          name: poster.title,
          description: poster.alt,
          caption: `${captionText(poster)} (${poster.meta})`,
        },
      })),
    },
    // The mentoring stories on the page: one ImageObject each, its name and caption the card's title and
    // text, the organizations on the card as `mentions`.
    {
      "@type": "ItemList",
      "@id": storiesId,
      name: STORIES_TITLE,
      description: STORIES_DESCRIPTION,
      numberOfItems: stories.length,
      itemListElement: stories.map((story, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ImageObject",
          "@id": `${home}#story-${story.image}`,
          contentUrl: `${SITE_URL}/assets/stories/${story.image}-480.webp`,
          encodingFormat: "image/webp",
          width: 480,
          height: 664,
          name: story.title,
          caption: story.text,
          description: story.alt,
          mentions: story.logos.map((logo) => ({ "@type": "Thing", name: logo.name })),
        },
      })),
    },
    // The slide decks on the page: each links to its own page, where its PresentationDigitalDocument is described.
    {
      "@type": "ItemList",
      "@id": slidesId,
      name: SLIDES_TITLE,
      description: SLIDES_DESCRIPTION,
      numberOfItems: slideDecks.length,
      itemListElement: slideDecks.map((deck, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: deckUrl(deck),
        item: {
          "@type": "PresentationDigitalDocument",
          "@id": `${deckUrl(deck)}#deck`,
          name: deck.title,
          description: deck.sentence,
          url: deckUrl(deck),
          thumbnailUrl: `${SITE_URL}${deckCover(deck)}`,
        },
      })),
    },
    // The selected work on the page (only when it is shown): each card links to its page or to Behance.
    ...(selectedWork.length
      ? [
          {
            "@type": "ItemList",
            "@id": workId,
            name: WORK_TITLE,
            description: WORK_DESCRIPTION,
            numberOfItems: selectedWork.length,
            itemListElement: selectedWork.map((p, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: workUrl(p),
              name: p.title,
              image: `${SITE_URL}${workCover(p.art, "16x9")}`,
            })),
          },
        ]
      : []),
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
