import type { Metadata } from "next";
import Link from "next/link";
import { CaseJsonLd } from "@/components/case-study/case-json-ld";
import {
  Chip,
  Num,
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
import {
  ChosenTower,
  ClientsRules,
  CutTheScope,
  EverythingBuildable,
  OneCaseStartToFinish,
  PracticeOverLecture,
} from "@/components/case-study/illustrations";
import { PolaroidBoard } from "@/components/case-study/polaroid-board";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { SiteFooter } from "@/components/site-footer";
import {
  BRI_CASE_OG_IMAGE,
  BRI_CASE_PATH,
  BRI_CASE_PUBLISHED,
  BRI_CASE_PUBLISHED_ON,
  briCase as c,
  briPhotos,
} from "@/lib/bri-case-study";
import { stories } from "@/lib/content";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";
import "../case-study.css";
import "../art.css";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: BRI_CASE_PATH },
  // Unlisted until the owner clears the open items, see BRI_CASE_PUBLISHED.
  robots: BRI_CASE_PUBLISHED
    ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: "article",
    siteName: SITE_NAME,
    title: c.meta.title,
    description: c.meta.description,
    url: BRI_CASE_PATH,
    locale: "en_US",
    authors: [PERSON_NAME],
    ...(BRI_CASE_PUBLISHED ? { publishedTime: BRI_CASE_PUBLISHED_ON } : {}),
    images: [{ url: BRI_CASE_OG_IMAGE, width: 1200, height: 630, alt: briPhotos[2]?.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: [BRI_CASE_OG_IMAGE],
  },
};

const chip = (style: string, text: string) => <Chip style={style}>{text}</Chip>;

type Fact = { glyph: GlyphName; hue: Hue };
const factIcons: Fact[] = [
  { glyph: "mic", hue: "neutral" },
  { glyph: "graduation-cap", hue: "neutral" },
  { glyph: "map-pin", hue: "neutral" },
  { glyph: "users-round", hue: "neutral" },
];
const statIcons: Fact[] = [
  { glyph: "calendar-days", hue: "neutral" },
  { glyph: "users", hue: "neutral" },
  { glyph: "timer", hue: "neutral" },
  { glyph: "layout-grid", hue: "neutral" },
];

const roleLooks: Fact[] = [
  { glyph: "lightbulb", hue: "neutral" },
  { glyph: "wand-sparkles", hue: "blue" },
  { glyph: "presentation", hue: "neutral" },
];
const roleSteps: StepItem[] = c.role.steps.map((s, i) => ({
  key: s.title,
  glyph: roleLooks[i]?.glyph ?? "lightbulb",
  hue: roleLooks[i]?.hue ?? "neutral",
  corner: chip(s.chipStyle, s.chip),
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const whoLooks: Fact[] = [
  { glyph: "users", hue: "neutral" },
  { glyph: "sparkles", hue: "indigo" },
  { glyph: "scan-search", hue: "blue" },
  { glyph: "list-checks", hue: "neutral" },
];
const whoSteps: StepItem[] = c.questions.whoDoesWhat.map((s, i) => ({
  key: s.title,
  glyph: whoLooks[i]?.glyph ?? "users",
  hue: whoLooks[i]?.hue ?? "neutral",
  corner: <Num n={s.n} />,
  meta: chip(s.chipStyle, s.chip),
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
  motion: s.chipStyle === "dashed" ? "cs-twinkle" : undefined,
}));

const rehearsalLooks: Fact[] = [
  { glyph: "user-round", hue: "neutral" },
  { glyph: "bug", hue: "blue" },
  { glyph: "wrench", hue: "neutral" },
  { glyph: "repeat", hue: "neutral" },
];
const rehearsalSteps: StepItem[] = c.rehearsal.steps.map((s, i) => ({
  key: s.title,
  glyph: rehearsalLooks[i]?.glyph ?? "user-round",
  hue: rehearsalLooks[i]?.hue ?? "neutral",
  corner: <Num n={s.n} />,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const journeyLooks: Fact[] = [
  { glyph: "search", hue: "neutral" },
  { glyph: "wand-sparkles", hue: "neutral" },
  { glyph: "circle-check", hue: "neutral" },
  { glyph: "layers", hue: "blue" },
];
const journeySteps: StepItem[] = c.journey.steps.map((s, i) => ({
  key: s.title,
  glyph: journeyLooks[i]?.glyph ?? "search",
  hue: journeyLooks[i]?.hue ?? "neutral",
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.style === "dark" ? "strong" : undefined,
}));

// Each decision's picture sits on a wash of its hue: blue for the three that teach, green for the rule that keeps it safe.
const decisions = [
  { Art: PracticeOverLecture, hue: "blue" },
  { Art: OneCaseStartToFinish, hue: "blue" },
  { Art: CutTheScope, hue: "blue" },
  { Art: ClientsRules, hue: "green" },
] as const;

// The two other stories on the home page, in the live copy (the package's proposed Samsung line is not used).
const moreStories = stories.slice(1);
// The top bar repeats the BRI story card of the home page.
const card = stories[0];

export default function BriCaseStudy() {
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

            <PolaroidBoard photos={briPhotos} label="Photos from the workshop" />

            <ul className="cs-facts">
              {c.hero.facts.map((fact, i) => (
                <li key={fact.label}>
                  <Tile glyph={factIcons[i]?.glyph ?? "mic"} hue="neutral" />
                  <div>
                    <p className="cs-fact-label">{fact.label}</p>
                    <p className="cs-fact-value">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ul className="cs-stats">
              {c.hero.stats.map((stat, i) => (
                <li key={stat.label}>
                  <Tile glyph={statIcons[i]?.glyph ?? "calendar-days"} hue="neutral" />
                  <span className="cs-stat-value">{stat.value}</span>
                  <span className="cs-stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>
          </header>

          <Section id="shift" title={c.shift.title} lead={c.shift.lead}>
            <Shift
              tone="tint"
              hue="blue"
              from={{ glyph: "blocks", ...c.shift.from, art: <EverythingBuildable /> }}
              to={{ glyph: "target", ...c.shift.to, art: <ChosenTower /> }}
            />
            <Paragraphs items={c.shift.paragraphs} />
          </Section>

          <Section id="role" title={c.role.title} lead={c.role.lead}>
            <Steps items={roleSteps} cols={3} />
            <Paragraphs items={c.role.paragraphs} />
          </Section>

          <Section id="design" title={c.design.title} lead={c.design.lead}>
            <ul className="cs-decisions">
              {c.design.cards.map((item, i) => {
                const { Art, hue } = decisions[i] ?? decisions[0];
                return (
                  <li key={item.title} data-hue={hue}>
                    <div className="cs-art">
                      <Art />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section id="questions" title={c.questions.title} lead={c.questions.lead}>
            <ol className="cs-questions">
              {c.questions.questions.map((q) => (
                <li key={q.label}>
                  <Num n={q.n} />
                  <div>
                    <p className="cs-kicker">{q.label}</p>
                    <h3>{q.question}</h3>
                  </div>
                  <span className="cs-pill">{q.answer}</span>
                </li>
              ))}
            </ol>
            <Paragraphs items={c.questions.paragraphsBefore} />
            <Steps items={whoSteps} cols={4} />
            <Paragraphs items={c.questions.paragraphsAfter} />
          </Section>

          <Section id="rehearsal" title={c.rehearsal.title} lead={c.rehearsal.lead}>
            <Steps items={rehearsalSteps} cols={4} />
            <p className="cs-loop">
              <span className="cs-spin" aria-hidden="true">
                ↺
              </span>{" "}
              {c.rehearsal.loopbar.replace(/^↺\s*/, "")}
            </p>
            <Paragraphs items={c.rehearsal.paragraphs} />
          </Section>

          <Section id="journey" title={c.journey.title} lead={c.journey.lead}>
            <Steps items={journeySteps} cols={4} />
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
        published={BRI_CASE_PUBLISHED_ON}
        path={BRI_CASE_PATH}
        headline={c.hero.title}
        description={c.meta.description}
        abstract={c.hero.lede}
        image={BRI_CASE_OG_IMAGE}
        about={{
          name: "BRI Vibe Coding Challenge",
          startDate: "2026-10-29",
          endDate: "2026-10-31",
          place: "Bali",
        }}
        photos={briPhotos.map((photo) => ({
          src: `/assets/mentoring/${photo.file}-${photo.widths[1]}.webp`,
          width: photo.widths[1],
          height: photo.widths[1],
          alt: photo.alt,
        }))}
      />
    </>
  );
}
