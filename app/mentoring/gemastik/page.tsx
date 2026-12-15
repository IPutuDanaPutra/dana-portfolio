import type { Metadata } from "next";
import Link from "next/link";
import { CaseJsonLd } from "@/components/case-study/case-json-ld";
import {
  Paragraphs,
  Section,
  Shift,
  Steps,
  Tile,
  type Hue,
  type StepItem,
} from "@/components/case-study/blocks";
import {
  FreeScene,
  LoadAtNight,
  PaidScene,
  RulesInDaylight,
  TheNightCurve,
} from "@/components/case-study/gemastik-illustrations";
import { GlassBar } from "@/components/case-study/glass-bar";
import { type GlyphName } from "@/components/case-study/glyph";
import { PolaroidBoard } from "@/components/case-study/polaroid-board";
import {
  AgendaRows,
  JuryConverge,
  Lane,
  PairRows,
  PullQuote,
  QuestionRows,
  StrongShaky,
  TwoCards,
} from "@/components/case-study/teaching-blocks";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { SiteFooter } from "@/components/site-footer";
import {
  GEMASTIK_CASE_OG_IMAGE,
  GEMASTIK_CASE_PATH,
  GEMASTIK_CASE_PUBLISHED,
  GEMASTIK_CASE_PUBLISHED_ON,
  GEMASTIK_PHOTOS_CAPTION,
  gemastikCase as c,
  gemastikPhotos,
} from "@/lib/gemastik-case-study";
import { stories } from "@/lib/content";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";
import "../case-study.css";
import "../art.css";
import "../teaching.css";
import "./gemastik.css";

const OG_ALT = "A lantern glowing at 2 a.m., with the words 02:00.";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: GEMASTIK_CASE_PATH },
  // Unlisted until the owner clears the open items, see GEMASTIK_CASE_PUBLISHED.
  robots: GEMASTIK_CASE_PUBLISHED
    ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: "article",
    siteName: SITE_NAME,
    title: c.meta.title,
    description: c.meta.description,
    url: GEMASTIK_CASE_PATH,
    locale: "en_US",
    authors: [PERSON_NAME],
    ...(GEMASTIK_CASE_PUBLISHED ? { publishedTime: GEMASTIK_CASE_PUBLISHED_ON } : {}),
    images: [{ url: GEMASTIK_CASE_OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: [GEMASTIK_CASE_OG_IMAGE],
  },
};

const factGlyphs: GlyphName[] = ["compass", "trophy", "users-round", "message-square"];
const statGlyphs: GlyphName[] = ["calendar-days", "medal", "award"];

// The package names its icons by what they show; these are their Lucide glyphs.
const glyphOf = (icon: string): GlyphName =>
  (
    ({
      shield: "shield",
      moon: "moon",
      phone: "smartphone",
      ring: "life-buoy",
      house: "house",
    }) as Record<string, GlyphName>
  )[icon] ?? "shield";

const planLooks: { glyph: GlyphName; hue: Hue }[] = [
  { glyph: "calculator", hue: "blue" },
  { glyph: "lightbulb", hue: "neutral" },
  { glyph: "map", hue: "neutral" },
  { glyph: "repeat", hue: "neutral" },
];
const planSteps: StepItem[] = c.plan.steps.map((s, i) => ({
  key: s.title,
  glyph: planLooks[i]?.glyph ?? "lightbulb",
  hue: planLooks[i]?.hue ?? "neutral",
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

// The top bar repeats this story's card of the home page; the other cards are the "More" links.
const card = stories.find((story) => story.title === c.hero.title);
const moreStories = stories.filter((story) => story !== card);

export default function GemastikCaseStudy() {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="cs">
        {card ? (
          <GlassBar
            title={card.title}
            description={card.text}
            href="/#stories"
            backLabel="Back to Mentoring stories"
          />
        ) : null}

        <article>
          <header className="cs-hero">
            <p className="cs-eyebrow">{c.hero.eyebrow}</p>
            <h1>{c.hero.title}</h1>
            <p className="cs-lede">{c.hero.lede}</p>

            <figure className="cs-photos">
              <PolaroidBoard photos={gemastikPhotos} label="Photos from the project" />
              <figcaption>{GEMASTIK_PHOTOS_CAPTION}</figcaption>
            </figure>

            <ul className="cs-facts">
              {c.hero.facts.map((fact, i) => (
                <li key={fact.label}>
                  <Tile glyph={factGlyphs[i] ?? "compass"} hue="neutral" />
                  <div>
                    <p className="cs-fact-label">{fact.label}</p>
                    <p className="cs-fact-value">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ul className="cs-stats" data-cols="3">
              {c.hero.stats.map((stat, i) => (
                <li key={stat.label}>
                  <Tile glyph={statGlyphs[i] ?? "calendar-days"} hue="neutral" />
                  <span className="cs-stat-value">{stat.value}</span>
                  <span className="cs-stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>
          </header>

          <Section id="bet" title={c.bet.title} lead={c.bet.lead}>
            <Shift
              tone="tint"
              hue="orange"
              from={{ glyph: glyphOf(c.bet.shift.from.icon), ...c.bet.shift.from }}
              to={{ glyph: glyphOf(c.bet.shift.to.icon), ...c.bet.shift.to }}
            />
            <div className="cs-art cs-art-wide">
              <TheNightCurve />
            </div>
            <Paragraphs items={c.bet.paragraphs} />
          </Section>

          <Section id="jury" title={c.jury.title} lead={c.jury.lead}>
            <JuryConverge
              resultTone="tint"
              cards={c.jury.cards}
              result={{ glyph: glyphOf(c.jury.result.icon), ...c.jury.result }}
            />
            <Paragraphs items={c.jury.paragraphs} />
          </Section>

          <Section id="lane" title={c.lane.title} lead={c.lane.lead}>
            <Lane rows={c.lane.rows} final={c.lane.final} />
            <Paragraphs items={c.lane.paragraphs} />
          </Section>

          <Section id="found" title={c.found.title} lead={c.found.lead}>
            <StrongShaky strong={c.found.strong} shaky={c.found.shaky} />
            <Paragraphs items={c.found.paragraphs} />
          </Section>

          <Section
            id="session1"
            kicker={c.session1.kicker}
            title={c.session1.title}
            lead={c.session1.lead}
          >
            <AgendaRows rows={c.session1.agenda} />
            <Paragraphs items={c.session1.paragraphs} />
          </Section>

          <Section
            id="questions"
            kicker={c.questions.kicker}
            title={c.questions.title}
            lead={c.questions.lead}
          >
            <QuestionRows heads={c.questions.heads} rows={c.questions.rows} />
            <Paragraphs items={c.questions.paragraphsBeforeShift} />
            <Shift
              tone="tint"
              hue="blue"
              from={{
                glyph: glyphOf(c.questions.shift.from.icon),
                ...c.questions.shift.from,
                art: <LoadAtNight />,
              }}
              to={{
                glyph: glyphOf(c.questions.shift.to.icon),
                ...c.questions.shift.to,
                art: <RulesInDaylight />,
              }}
            />
            <Paragraphs items={c.questions.paragraphs} />
          </Section>

          <Section id="plan" kicker={c.plan.kicker} title={c.plan.title} lead={c.plan.lead}>
            <Steps items={planSteps} cols={4} />
            <p className="cs-loop cs-skipped">{c.plan.skipped}</p>
            <Paragraphs items={c.plan.paragraphs} />
          </Section>

          <Section
            id="research"
            kicker={c.research.kicker}
            title={c.research.title}
            lead={c.research.lead}
          >
            <PairRows
              tags={["Their question", "My answer"]}
              rows={c.research.qa.map((row) => ({ left: row.question, right: row.answer }))}
            />
            <Paragraphs items={c.research.paragraphsBeforeQuote} />
            <PullQuote text={c.research.quote.text} caption={c.research.quote.caption} />
            <TwoCards
              items={c.research.freePaid.map((item, i) => ({
                glyph: glyphOf(item.icon),
                title: item.title,
                sub: item.sub,
                art: i ? <PaidScene /> : <FreeScene />,
              }))}
            />
            <Paragraphs items={c.research.paragraphs} />
          </Section>

          <Section id="final" kicker={c.final.kicker} title={c.final.title} lead={c.final.lead}>
            <PairRows
              heads={c.final.heads}
              rows={c.final.pairs.map((pair) => ({
                leftKicker: pair.who,
                left: pair.concern,
                right: pair.answer,
              }))}
            />
            <Paragraphs items={c.final.paragraphs} />
          </Section>

          <Section id="principles" title={c.principles.title}>
            <ol className="cs-principles">
              {c.principles.principles.map((p) => (
                <li key={p.n}>
                  <span className="cs-badge" aria-hidden="true">
                    {p.n}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </Section>
        </article>

        <Section id="more" title={c.more.title}>
          <ul className="cs-more">
            {moreStories.map((story) => (
              <li key={story.image}>
                <Link
                  className="cs-more-card"
                  href={`/#story-${story.image}`}
                  data-cursor-text="See story"
                >
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <SiteFooter />
        <CursorLabel />
      </main>
      <CaseJsonLd
        published={GEMASTIK_CASE_PUBLISHED_ON}
        path={GEMASTIK_CASE_PATH}
        headline={c.hero.title}
        description={c.meta.description}
        abstract={c.hero.lede}
        image={GEMASTIK_CASE_OG_IMAGE}
        about={{ name: "GEMASTIK XIX 2026, UI/UX Design" }}
        mentions={["GEMASTIK XIX", "Universitas Airlangga"]}
        photos={gemastikPhotos.map((photo) => ({
          src: `/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
          width: photo.widths[1],
          height: Math.round(photo.widths[1] * (photo.ratio ?? 1)),
          alt: photo.alt,
        }))}
      />
    </>
  );
}
