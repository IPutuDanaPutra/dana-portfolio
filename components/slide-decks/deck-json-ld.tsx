import {
  deckCover,
  deckOg,
  deckOrgs,
  deckPdf,
  deckUrl,
  slideImage,
  SLIDES_TITLE,
  type SlideDeck,
} from "@/lib/slide-decks";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const personId = `${SITE_URL}/#person`;

/** One graph per deck page: the deck as a PresentationDigitalDocument by the Person, with the talk it was
 *  shared at (date and place as the page states them), the PDF, every slide as an ImageObject described by its alt
 *  text, and the breadcrumb back to the home page's "Slide decks". */
export function DeckJsonLd({ deck }: { deck: SlideDeck }) {
  const page = deckUrl(deck);
  const online = deck.place === null;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "PresentationDigitalDocument",
        "@id": `${page}#deck`,
        name: deck.title,
        description: deck.sentence,
        abstract: deck.lede,
        url: page,
        mainEntityOfPage: { "@type": "WebPage", "@id": page },
        inLanguage: "en",
        datePublished: deck.date,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@type": "Person", "@id": personId, name: PERSON_NAME, url: `${SITE_URL}/` },
        publisher: { "@id": personId },
        image: [`${SITE_URL}${deckOg(deck)}`],
        thumbnailUrl: `${SITE_URL}${deckCover(deck)}`,
        sameAs: [deck.linkedin],
        encoding: {
          "@type": "MediaObject",
          contentUrl: `${SITE_URL}${deckPdf(deck)}`,
          encodingFormat: "application/pdf",
        },
        about: {
          "@type": "Event",
          name: deck.event,
          startDate: deck.date,
          eventAttendanceMode: online
            ? "https://schema.org/OnlineEventAttendanceMode"
            : "https://schema.org/OfflineEventAttendanceMode",
          location: online
            ? { "@type": "VirtualLocation", name: "Online" }
            : { "@type": "Place", name: deck.place },
        },
        mentions: deck.mentions.map((name) => ({
          "@type": "Organization",
          name,
          ...(deckOrgs[name] ? { url: deckOrgs[name].href } : {}),
        })),
        hasPart: deck.alts.map((alt, i) => ({
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}${slideImage(deck, i + 1)}`,
          encodingFormat: "image/webp",
          width: 1600,
          height: 900,
          position: i + 1,
          description: alt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: SLIDES_TITLE,
            item: `${SITE_URL}/#slide-decks`,
          },
          { "@type": "ListItem", position: 3, name: deck.title, item: page },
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
