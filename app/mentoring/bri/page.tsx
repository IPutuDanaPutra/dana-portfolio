import type { Metadata } from "next";
import Link from "next/link";
import { CaseJsonLd } from "@/components/case-study/case-json-ld";
import {
  Chip,
  Num,
  Paragraphs,
  Photo,
  Section,
  Steps,
  type StepItem,
} from "@/components/case-study/blocks";
import { Glyph } from "@/components/case-study/glyph";
import {
  ClientsRules,
  CutTheScope,
  OneCaseStartToFinish,
  PracticeOverLecture,
} from "@/components/case-study/illustrations";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { SiteFooter } from "@/components/site-footer";
import {
  BRI_CASE_DAY2_IMAGE,
  BRI_CASE_HERO_IMAGE,
  BRI_CASE_OG_IMAGE,
  BRI_CASE_PATH,
  BRI_CASE_PUBLISHED,
  briCase as c,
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
    images: [{ url: BRI_CASE_OG_IMAGE, width: 1200, height: 630, alt: c.hero.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: [BRI_CASE_OG_IMAGE],
  },
};

const chip = (style: string, text: string) => <Chip style={style}>{text}</Chip>;

const roleGlyphs = ["lightbulb", "wand-sparkles", "presentation"] as const;
const roleSteps: StepItem[] = c.role.steps.map((s, i) => ({
  key: s.title,
  glyph: roleGlyphs[i] ?? "lightbulb",
  corner: chip(s.chipStyle, s.chip),
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const whoGlyphs = ["users", "sparkles", "scan-search", "list-checks"] as const;
const whoSteps: StepItem[] = c.questions.whoDoesWhat.map((s, i) => ({
  key: s.title,
  glyph: whoGlyphs[i] ?? "users",
  corner: <Num n={s.n} />,
  meta: chip(s.chipStyle, s.chip),
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const rehearsalGlyphs = ["user-round", "bug", "wrench", "repeat"] as const;
const rehearsalSteps: StepItem[] = c.rehearsal.steps.map((s, i) => ({
  key: s.title,
  glyph: rehearsalGlyphs[i] ?? "user-round",
  corner: <Num n={s.n} />,
  title: s.title,
  sub: s.sub,
  tone: s.emphasis ? "emphasis" : undefined,
}));

const journeyGlyphs = ["search", "wand-sparkles", "circle-check", "layers"] as const;
const journeySteps: StepItem[] = c.journey.steps.map((s, i) => ({
  key: s.title,
  glyph: journeyGlyphs[i] ?? "search",
  meta: <span className="cs-kicker">{s.label}</span>,
  title: s.title,
  sub: s.sub,
  tone: s.style === "dark" ? "dark" : undefined,
}));

const illustrations = [PracticeOverLecture, OneCaseStartToFinish, CutTheScope, ClientsRules];

// The two other stories on the home page, in the live copy (the package's proposed Samsung line is not used).
const moreStories = stories.slice(1);

export default function BriCaseStudy() {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="cs">
        <Link className="cs-back" href="/#stories">
          <Glyph name="arrow-left" />
          Mentoring stories
        </Link>

        <article>
          <header className="cs-hero">
            <p className="cs-eyebrow">{c.hero.eyebrow}</p>
            <h1>{c.hero.title}</h1>
            <p className="cs-lede">{c.hero.lede}</p>

            <figure className="cs-photo cs-photo-hero">
              <Photo
                base={BRI_CASE_HERO_IMAGE}
                widths={[720, 1200, 1800]}
                art={{
                  base: `${BRI_CASE_HERO_IMAGE}-closeup`,
                  widths: [480, 720],
                  media: "(max-width: 600px)",
                }}
                sizes="(max-width: 600px) 100vw, (max-width: 960px) 692px, 852px"
                alt={c.hero.imageAlt}
                width={1800}
                height={771}
                priority
              />
            </figure>

            <dl className="cs-facts">
              {c.hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <dl className="cs-stats">
              {c.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <Section id="shift" title={c.shift.title} lead={c.shift.lead}>
            <div className="cs-shift">
              <div className="cs-card">
                <span className="cs-tile">
                  <Glyph name="blocks" />
                </span>
                <h3>{c.shift.from.title}</h3>
                <p>{c.shift.from.sub}</p>
              </div>
              <span className="cs-next" aria-hidden="true">
                <Glyph name="arrow-right" />
              </span>
              <div className="cs-card" data-tone="dark">
                <span className="cs-tile">
                  <Glyph name="target" />
                </span>
                <h3>{c.shift.to.title}</h3>
                <p>{c.shift.to.sub}</p>
              </div>
            </div>
            <Paragraphs items={c.shift.paragraphs} />
          </Section>

          <Section id="role" title={c.role.title} lead={c.role.lead}>
            <Steps items={roleSteps} cols={3} />
            <figure className="cs-photo cs-photo-day2">
              <Photo
                base={BRI_CASE_DAY2_IMAGE}
                widths={[480, 800]}
                sizes="(max-width: 692px) calc(100vw - 48px), 644px"
                alt={c.role.photoAlt}
                width={800}
                height={533}
              />
              <figcaption>{c.role.photoCaption}</figcaption>
            </figure>
            <Paragraphs items={c.role.paragraphs} />
          </Section>

          <Section id="design" title={c.design.title} lead={c.design.lead}>
            <ul className="cs-decisions">
              {c.design.cards.map((card, i) => {
                const Illustration = illustrations[i] ?? PracticeOverLecture;
                return (
                  <li key={card.title}>
                    <div className="cs-art">
                      <Illustration />
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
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
              <span aria-hidden="true">↺</span> {c.rehearsal.loopbar.replace(/^↺\s*/, "")}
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
                  <span className="cs-kicker" aria-hidden="true">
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
              <li className="cs-card" key={story.image}>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Link className="cs-back cs-back-end" href="/#stories">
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
