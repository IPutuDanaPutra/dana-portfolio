import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, Tile } from "@/components/case-study/blocks";
import { GlassBar } from "@/components/case-study/glass-bar";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { Icon } from "@/components/icon";
import { DeckCard } from "@/components/slide-decks/deck-card";
import { OrgText } from "@/components/slide-decks/org-text";
import { DeckJsonLd } from "@/components/slide-decks/deck-json-ld";
import { SlideViewer } from "@/components/slide-decks/slide-viewer";
import { SiteFooter } from "@/components/site-footer";
import { outbound, track } from "@/lib/analytics";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";
import {
  deckOg,
  deckOrgs,
  deckPath,
  deckPdf,
  findDeck,
  SLIDES_TITLE,
  slideDecks,
} from "@/lib/slide-decks";
import "../../mentoring/case-study.css";
import "../slides.css";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ slide?: string | string[] }>;
};

// Only the decks that exist; any other /slides/<x> is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => slideDecks.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const deck = findDeck((await params).slug);
  if (!deck) return {};
  const title = `${deck.title} | ${PERSON_NAME}`;
  return {
    title,
    description: deck.sentence,
    // ?slide=N is the same page: one canonical address per deck
    alternates: { canonical: deckPath(deck) },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title,
      description: deck.sentence,
      url: deckPath(deck),
      locale: "en_US",
      authors: [PERSON_NAME],
      publishedTime: deck.date,
      images: [{ url: deckOg(deck), width: 1200, height: 630, alt: deck.alts[0] }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: deck.sentence,
      images: [deckOg(deck)],
    },
  };
}

/** The sentence with every organization it names turned into a link (where its address is known). */
function withOrgs(text: string, names: readonly string[]) {
  const pattern = new RegExp(
    `(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  );
  return text.split(pattern).map((part, i) => {
    const org = deckOrgs[part];
    return org ? <OrgText key={i} name={part} href={org.href} icon={org.icon} /> : part;
  });
}

export default async function DeckPage({ params, searchParams }: Props) {
  const deck = findDeck((await params).slug);
  if (!deck) notFound();
  const asked = Number.parseInt([(await searchParams).slide].flat()[0] ?? "", 10);
  const initial = Math.min(deck.alts.length, Math.max(1, Number.isNaN(asked) ? 1 : asked));
  const next = slideDecks.find((other) => other !== deck);
  // "478 people registered for this free online session. Hosted by …": the count is set large, the words stay as written
  const [, count, what, host] = deck.about.match(/^(\d+) ([^.]+\.) (.*)$/s) ?? [
    null,
    null,
    null,
    deck.about,
  ];

  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="cs">
        <GlassBar title={deck.title} description={SLIDES_TITLE} href="/#slide-decks" />

        <article>
          <header className="cs-hero deck-hero">
            <p className="cs-eyebrow">{deck.eyebrow}</p>
            <h1>{deck.title}</h1>
            <p className="cs-lede">{deck.lede}</p>
          </header>

          <SlideViewer deck={deck} initial={initial} />

          <div className="deck-actions">
            <a
              className="deck-btn"
              href={deck.linkedin}
              target="_blank"
              rel="noopener"
              data-cursor-text="View on LinkedIn"
              {...outbound("slides", deck.linkedin, deck.title)}
            >
              View on LinkedIn
              <Icon name="arrow-up-right" />
            </a>
            {/* Download PDF is this one link: delete it and nothing else changes */}
            <a
              className="deck-btn"
              data-tone="ink"
              href={deckPdf(deck)}
              download={`${deck.slug}.pdf`}
              data-cursor-text="Download the PDF"
              {...track("download", { deck: deck.slug, kind: "pdf" })}
            >
              Download PDF
            </a>
          </div>

          <Section id="about" title="About this session">
            <div className="cs-card deck-about" data-tip-bounds="">
              {count ? (
                <div className="deck-about-head">
                  <Tile glyph="users-round" hue="blue" />
                  <div>
                    <p className="deck-about-count">{count}</p>
                    <p className="deck-about-what">{what}</p>
                  </div>
                </div>
              ) : null}
              <p className="deck-about-host">{withOrgs(host, deck.mentions)}</p>
            </div>
            <details className="deck-text">
              <summary>
                <Tile glyph="file-text" hue="neutral" />
                Read the slides as text
              </summary>
              <ol>
                {deck.alts.map((alt) => (
                  <li key={alt}>{alt}</li>
                ))}
              </ol>
            </details>
          </Section>
        </article>

        {next ? (
          <Section id="next" title="Read next">
            <ul className="work-grid">
              <li data-size="half">
                <DeckCard deck={next} />
              </li>
            </ul>
          </Section>
        ) : null}

        <SiteFooter />
        <CursorLabel />
      </main>
      <DeckJsonLd deck={deck} />
    </>
  );
}
