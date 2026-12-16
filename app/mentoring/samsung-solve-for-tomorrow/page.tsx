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
import { GlassBar } from "@/components/case-study/glass-bar";
import { type GlyphName } from "@/components/case-study/glyph";
import { PolaroidBoard } from "@/components/case-study/polaroid-board";
import {
  AskedBack,
  HandedOver,
  PlainSurface,
  ProjectedScreen,
  QuestionPath,
} from "@/components/case-study/samsung-illustrations";
import {
  DesignThinking,
  EffectTiles,
  Lane,
  PairRows,
  Podium,
  QuestionRows,
  TwoCards,
} from "@/components/case-study/teaching-blocks";
import { Voices } from "@/components/case-study/voices";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { SiteFooter } from "@/components/site-footer";
import { stories } from "@/lib/content";
import {
  SAMSUNG_CASE_OG_IMAGE,
  SAMSUNG_CASE_PATH,
  SAMSUNG_CASE_PUBLISHED,
  SAMSUNG_CASE_PUBLISHED_ON,
  SAMSUNG_PHOTOS_CAPTION,
  samsungCase as c,
  samsungPhotos,
  samsungVoice,
} from "@/lib/samsung-case-study";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";
import "../case-study.css";
import "../teaching.css";
import "./samsung.css";

const OG_ALT = "A small robot projecting a touchscreen, with the word Why? beside it.";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: SAMSUNG_CASE_PATH },
  // Unlisted unless published, see SAMSUNG_CASE_PUBLISHED.
  robots: SAMSUNG_CASE_PUBLISHED
    ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: "article",
    siteName: SITE_NAME,
    title: c.meta.title,
    description: c.meta.description,
    url: SAMSUNG_CASE_PATH,
    locale: "en_US",
    authors: [PERSON_NAME],
    ...(SAMSUNG_CASE_PUBLISHED ? { publishedTime: SAMSUNG_CASE_PUBLISHED_ON } : {}),
    images: [{ url: SAMSUNG_CASE_OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: [SAMSUNG_CASE_OG_IMAGE],
  },
};

const factGlyphs: GlyphName[] = ["compass", "trophy", "users-round", "video"];
const statGlyphs: GlyphName[] = ["users", "flag", "medal"];

// The package names its icons by what they show; these are their glyphs.
const glyphOf = (icon: string): GlyphName =>
  (
    ({
      surface: "surface",
      tap: "tap",
      answer: "spoon",
      ask: "speech-question",
      bulb: "lightbulb",
      coin: "circle-dollar-sign",
    }) as Record<string, GlyphName>
  )[icon] ?? "lightbulb";

type Look = { glyph: GlyphName; hue: Hue };
const stepsOf = (
  items: readonly { label: string; title: string; sub: string; emphasis?: boolean }[],
  looks: readonly Look[],
): StepItem[] =>
  items.map((s, i) => ({
    key: s.title,
    glyph: looks[i]?.glyph ?? "flag",
    hue: looks[i]?.hue ?? "neutral",
    meta: <span className="cs-kicker">{s.label}</span>,
    title: s.title,
    sub: s.sub,
    tone: s.emphasis ? "emphasis" : undefined,
  }));

const programSteps = stepsOf(c.program.steps, [
  { glyph: "pencil", hue: "neutral" },
  { glyph: "presentation", hue: "neutral" },
  { glyph: "flag", hue: "blue" },
  { glyph: "trophy", hue: "green" },
]);
const weekSteps = stepsOf(c.weeks.steps, [
  { glyph: "repeat", hue: "neutral" },
  { glyph: "list-checks", hue: "neutral" },
  { glyph: "message-circle-question", hue: "blue" },
]);
const showTiles = stepsOf(c.showing.tiles, [
  { glyph: "pencil", hue: "green" },
  { glyph: "box", hue: "green" },
  { glyph: "bot", hue: "green" },
  { glyph: "flask-conical", hue: "green" },
]);

// The top bar repeats this story's card of the home page; the other two cards are the "More" links.
const card = stories.find((story) => story.image.startsWith("samsung-solve-for-tomorrow"));
const moreStories = stories.filter((story) => story !== card);

export default function SamsungCaseStudy() {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="cs">
        {card ? <GlassBar title={card.title} description={card.text} href="/#stories" /> : null}

        <article>
          <header className="cs-hero">
            <p className="cs-eyebrow">{c.hero.eyebrow}</p>
            <h1>{c.hero.title}</h1>
            <p className="cs-lede">{c.hero.lede}</p>

            <figure className="cs-photos" data-shape="square">
              <PolaroidBoard photos={samsungPhotos} label="Photos from the project" />
              <figcaption>{SAMSUNG_PHOTOS_CAPTION}</figcaption>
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
                  <Tile glyph={statGlyphs[i] ?? "users"} hue="neutral" />
                  <span className="cs-stat-value">{stat.value}</span>
                  <span className="cs-stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>
          </header>

          <Section id="program" title={c.program.title} lead={c.program.lead}>
            <Steps items={programSteps} cols={4} />
            <Paragraphs items={c.program.paragraphs} />
          </Section>

          <Section id="team" title={c.team.title} lead={c.team.lead}>
            <Shift
              tone="tint"
              hue="green"
              from={{
                glyph: glyphOf(c.team.shift.from.icon),
                ...c.team.shift.from,
                art: <PlainSurface />,
              }}
              to={{
                glyph: glyphOf(c.team.shift.to.icon),
                ...c.team.shift.to,
                art: <ProjectedScreen />,
              }}
            />
            <Paragraphs items={c.team.paragraphs} />
          </Section>

          <Section id="lane" title={c.lane.title} lead={c.lane.lead}>
            <Lane rows={c.lane.rows} final={c.lane.final} finalTone="tint" />
            <Paragraphs items={c.lane.paragraphs} />
          </Section>

          <Section id="way" title={c.way.title} lead={c.way.lead}>
            <Shift
              tone="tint"
              hue="blue"
              from={{
                glyph: glyphOf(c.way.shift.from.icon),
                ...c.way.shift.from,
                art: <HandedOver />,
              }}
              to={{
                glyph: glyphOf(c.way.shift.to.icon),
                ...c.way.shift.to,
                art: <AskedBack />,
              }}
            />
            <Paragraphs items={c.way.paragraphs} />
            <DesignThinking steps={c.way.steps} />
            <p className="cs-p cs-effects-intro">{c.way.effectsIntro}</p>
            <EffectTiles items={c.way.effects} />
          </Section>

          <Section id="questions" title={c.questions.title} lead={c.questions.lead}>
            <div className="cs-art cs-art-wide">
              <QuestionPath steps={c.way.steps.map((step) => step.title)} />
            </div>
            <QuestionRows heads={c.questions.heads} rows={c.questions.rows} />
            <Paragraphs items={c.questions.paragraphs} />
          </Section>

          <Section id="weeks" title={c.weeks.title} lead={c.weeks.lead}>
            <Steps items={weekSteps} cols={3} />
            <Paragraphs items={c.weeks.paragraphs} />
          </Section>

          <Section id="choices" title={c.choices.title} lead={c.choices.lead}>
            <PairRows
              tags={c.choices.heads}
              strongLeft
              rows={c.choices.rows.map((row) => ({ left: row.choice, right: row.did }))}
            />
            <Paragraphs items={c.choices.paragraphs} />
          </Section>

          <Section id="showing" title={c.showing.title} lead={c.showing.lead}>
            <Steps items={showTiles} cols={4} arrows={false} />
            <Paragraphs items={c.showing.paragraphs} />
          </Section>

          <Section id="noticed" title={c.noticed.title} lead={c.noticed.lead}>
            <TwoCards
              second="tint"
              items={c.noticed.pair.map((item) => ({
                glyph: glyphOf(item.icon),
                title: item.title,
                sub: item.sub,
              }))}
            />
          </Section>

          <Section id="outcome" title={c.outcome.title} lead={c.outcome.lead}>
            <Podium {...c.outcome.podium} />
            <Paragraphs items={c.outcome.paragraphs} />
          </Section>

          <Section
            id="words"
            title="In their words"
            lead="A message from the team, as I received it."
          >
            <Voices {...samsungVoice} />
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
                  href={story.href ?? `/#story-${story.image}`}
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
        published={SAMSUNG_CASE_PUBLISHED_ON}
        path={SAMSUNG_CASE_PATH}
        headline={c.hero.title}
        description={c.meta.description}
        abstract={c.hero.lede}
        image={SAMSUNG_CASE_OG_IMAGE}
        about={{
          name: "Samsung Solve for Tomorrow 2024, Indonesia",
          startDate: "2024-05-31",
          endDate: "2024-10-26",
          place: "Indonesia",
        }}
        mentions={["Samsung R&D Institute Indonesia", "dibimbing.id"]}
        reviews={[{ text: samsungVoice.text, author: "CUbots team", team: true }]}
        photos={samsungPhotos.map((photo) => ({
          src: `/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
          width: photo.widths[1],
          height: Math.round(photo.widths[1] * (photo.ratio ?? 1)),
          alt: photo.alt,
        }))}
      />
    </>
  );
}
