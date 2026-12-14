import type { Metadata } from "next";
import Link from "next/link";
import { CaseJsonLd } from "@/components/case-study/case-json-ld";
import {
  Chip,
  Num,
  Paragraphs,
  Section,
  Steps,
  Tile,
  type Hue,
  type StepItem,
} from "@/components/case-study/blocks";
import { GlassBar } from "@/components/case-study/glass-bar";
import { Glyph, type GlyphName } from "@/components/case-study/glyph";
import {
  ClientsRules,
  CutTheScope,
  IllustrationDefs,
  OneCaseStartToFinish,
  PracticeOverLecture,
} from "@/components/case-study/illustrations";
import { PolaroidStack } from "@/components/case-study/polaroid-stack";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { SiteFooter } from "@/components/site-footer";
import {
  BRI_CASE_OG_IMAGE,
  BRI_CASE_PATH,
  BRI_CASE_PUBLISHED,
  briCase as c,
  briPhotos,
} from "@/lib/bri-case-study";
import { stories } from "@/lib/content";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";
import "./case-study.css";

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
  { glyph: "mic", hue: "indigo" },
  { glyph: "graduation-cap", hue: "teal" },
  { glyph: "map-pin", hue: "red" },
  { glyph: "users-round", hue: "green" },
];
const statIcons: Fact[] = [
  { glyph: "calendar-days", hue: "blue" },
  { glyph: "users", hue: "green" },
  { glyph: "timer", hue: "orange" },
  { glyph: "layout-grid", hue: "purple" },
];

const roleLooks: Fact[] = [
  { glyph: "lightbulb", hue: "teal" },
  { glyph: "wand-sparkles", hue: "blue" },
  { glyph: "presentation", hue: "green" },
];
const roleSteps: StepItem[] = c.role.steps.map((s, i) => ({
  key: s.title,
  glyph: roleLooks[i]?.glyph ?? "lightbulb",
  hue: roleLooks[i]?.hue ?? "teal",
  corner: chip(s.chipStyle, s.chip),
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const whoLooks: Fact[] = [
  { glyph: "users", hue: "blue" },
  { glyph: "sparkles", hue: "purple" },
  { glyph: "scan-search", hue: "teal" },
  { glyph: "list-checks", hue: "indigo" },
];
const whoSteps: StepItem[] = c.questions.whoDoesWhat.map((s, i) => ({
  key: s.title,
  glyph: whoLooks[i]?.glyph ?? "users",
  hue: whoLooks[i]?.hue ?? "blue",
  corner: <Num n={s.n} />,
  meta: chip(s.chipStyle, s.chip),
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
  motion: s.chipStyle === "dashed" ? "cs-twinkle" : undefined,
}));

const rehearsalLooks: Fact[] = [
  { glyph: "user-round", hue: "blue" },
  { glyph: "bug", hue: "orange" },
  { glyph: "wrench", hue: "yellow" },
  { glyph: "repeat", hue: "green" },
];
const rehearsalSteps: StepItem[] = c.rehearsal.steps.map((s, i) => ({
  key: s.title,
  glyph: rehearsalLooks[i]?.glyph ?? "user-round",
  hue: rehearsalLooks[i]?.hue ?? "blue",
  corner: <Num n={s.n} />,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const journeyLooks: Fact[] = [
  { glyph: "search", hue: "red" },
  { glyph: "wand-sparkles", hue: "orange" },
  { glyph: "circle-check", hue: "green" },
  { glyph: "layers", hue: "indigo" },
];
const journeySteps: StepItem[] = c.journey.steps.map((s, i) => ({
  key: s.title,
  glyph: journeyLooks[i]?.glyph ?? "search",
  hue: journeyLooks[i]?.hue ?? "red",
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.style === "dark" ? "strong" : undefined,
}));

const decisions = [
  { Art: PracticeOverLecture, hue: "orange" },
  { Art: OneCaseStartToFinish, hue: "pink" },
  { Art: CutTheScope, hue: "green" },
  { Art: ClientsRules, hue: "blue" },
] as const;
const questionHues: Hue[] = ["teal", "blue", "indigo", "purple", "pink"];
const principleHues: Hue[] = ["red", "orange", "yellow", "green", "blue", "purple"];

// The two other stories on the home page, in the live copy (the package's proposed Samsung line is not used).
const moreStories = stories.slice(1);
// The top bar repeats the BRI story card of the home page.
const card = stories[0];

export default function BriCaseStudy() {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <IllustrationDefs />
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

            <PolaroidStack photos={briPhotos} label="Photos from the workshop" />

            <ul className="cs-facts">
              {c.hero.facts.map((fact, i) => (
                <li key={fact.label}>
                  <Tile glyph={factIcons[i]?.glyph ?? "mic"} hue={factIcons[i]?.hue ?? "indigo"} />
                  <div>
                    <p className="cs-fact-label">{fact.label}</p>
                    <p className="cs-fact-value">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ul className="cs-stats">
              {c.hero.stats.map((stat, i) => (
                <li key={stat.label} data-hue={statIcons[i]?.hue}>
                  <Tile
                    glyph={statIcons[i]?.glyph ?? "calendar-days"}
                    hue={statIcons[i]?.hue ?? "blue"}
                  />
                  <span className="cs-stat-value">{stat.value}</span>
                  <span className="cs-stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>
          </header>

          <Section id="shift" title={c.shift.title} lead={c.shift.lead}>
            <div className="cs-shift">
              <div className="cs-card" data-hue="orange">
                <Tile glyph="blocks" hue="orange" />
                <h3>{c.shift.from.title}</h3>
                <p>{c.shift.from.sub}</p>
              </div>
              <span className="cs-next" aria-hidden="true">
                <Glyph name="arrow-right" />
              </span>
              <div className="cs-card" data-tone="strong" data-hue="indigo">
                <Tile glyph="target" hue="indigo" />
                <h3>{c.shift.to.title}</h3>
                <p>{c.shift.to.sub}</p>
              </div>
            </div>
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
                  <li key={item.title}>
                    <div className="cs-art" data-hue={hue}>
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
              {c.questions.questions.map((q, i) => (
                <li key={q.label} data-hue={questionHues[i]}>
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
              {c.principles.principles.map((p, i) => (
                <li key={p.n} data-hue={principleHues[i]}>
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
            {moreStories.map((story, i) => (
              <li className="cs-card" data-hue={i ? "orange" : "blue"} key={story.image}>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Link className="cs-back" href="/#stories">
          <Glyph name="arrow-left" />
          {c.more.footerLink.replace(/^←\s*/, "")}
        </Link>

        <SiteFooter />
        <CursorLabel />
      </main>
      <CaseJsonLd />
    </>
  );
}
