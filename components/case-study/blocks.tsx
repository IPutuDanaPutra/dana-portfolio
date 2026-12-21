import type { ReactNode } from "react";
import { Glyph, type GlyphName } from "./glyph";

// Building blocks of the case study page, all server components (no client JS). Styles: app/mentoring/bri/case-study.css.
// Mostly neutral: Apple blue marks what matters, indigo the AI, green a check; set with `data-hue`.

export type Hue = "neutral" | "blue" | "indigo" | "green";

/** A titled section: H2, a lead sentence, then whatever the section draws. */
export function Section({
  id,
  title,
  lead,
  kicker,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  /** A small line above the H2 that says where the section sits in a longer story. */
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <section className="cs-section" aria-labelledby={`${id}-title`}>
      {kicker ? <p className="cs-section-kicker">{kicker}</p> : null}
      <h2 id={`${id}-title`}>{title}</h2>
      {lead ? <p className="cs-lead">{lead}</p> : null}
      {children}
    </section>
  );
}

export const Paragraphs = ({ items }: { items: readonly string[] }) =>
  items.map((text) => (
    <p className="cs-p" key={text}>
      {text}
    </p>
  ));

/** "filled" and "outline" are the owner's two roles; "dashed" marks the AI. */
export function Chip({ style, children }: { style: string; children: ReactNode }) {
  return (
    <span className="cs-chip" data-style={style}>
      {children}
    </span>
  );
}

/** A colored app-icon tile holding a Lucide glyph. */
export const Tile = ({ glyph, hue }: { glyph: GlyphName; hue: Hue }) => (
  <span className="cs-tile" data-hue={hue === "neutral" ? undefined : hue} aria-hidden="true">
    <Glyph name={glyph} />
  </span>
);

export type StepItem = {
  key: string;
  glyph: GlyphName;
  hue: Hue;
  /** Top right of the card: a numbered circle or a chip. */
  corner?: ReactNode;
  /** Above the title: a small label or a chip. */
  meta?: ReactNode;
  title: string;
  sub: string;
  tone?: "emphasis" | "strong" | "frost";
  /** Class of a small animation on the tile (loops are off for reduced motion). */
  motion?: string;
};

export const Num = ({ n }: { n: number | string }) => (
  <span className="cs-num" aria-hidden="true">
    {n}
  </span>
);

/** A row of cards read left to right (an ordered list), a small arrow between neighbors. Three or four
 *  across; two across (or one) on phones, where the arrows go. */
export function Steps({
  items,
  cols,
  arrows = true,
}: {
  items: StepItem[];
  cols: 3 | 4;
  /** false for a row of cards that are not a sequence. */
  arrows?: boolean;
}) {
  return (
    <ol className="cs-steps" data-cols={cols}>
      {items.map((step, i) => (
        <li
          className="cs-step"
          data-tone={step.tone}
          data-hue={step.hue === "neutral" ? undefined : step.hue}
          key={step.key}
        >
          <div className="cs-step-top">
            <span className={`cs-tile ${step.motion ?? ""}`} aria-hidden="true">
              <Glyph name={step.glyph} />
            </span>
            {step.corner}
          </div>
          {step.meta ? <div className="cs-meta">{step.meta}</div> : null}
          <h3>{step.title}</h3>
          <p>{step.sub}</p>
          {arrows && i < items.length - 1 ? (
            <span className="cs-next" aria-hidden="true">
              <Glyph name="arrow-right" />
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

type ShiftSide = { glyph: GlyphName; title: string; sub: string; art?: ReactNode };

const ShiftHead = ({ side }: { side: ShiftSide }) =>
  side.art ? (
    <div className="cs-shift-art">{side.art}</div>
  ) : (
    <Tile glyph={side.glyph} hue="neutral" />
  );

/** Two cards and an arrow: where things stand, and where the work moves them. The second is the highlighted
 *  one (the aurora card, with `tone="frost"` the calm frosted card, or with `tone="tint"` a card washed in `hue`); stacked, arrow turned down, on phones.
 *  A side's `art` (a small picture) replaces its icon tile. */
export const Shift = ({
  from,
  to,
  tone = "strong",
  hue,
}: {
  from: ShiftSide;
  to: ShiftSide;
  tone?: "strong" | "tint" | "frost";
  hue?: Hue;
}) => (
  <div className="cs-shift">
    <div className="cs-card">
      <ShiftHead side={from} />
      <h3>{from.title}</h3>
      <p>{from.sub}</p>
    </div>
    <span className="cs-next" aria-hidden="true">
      <Glyph name="arrow-right" />
    </span>
    <div className="cs-card" data-tone={tone} data-hue={hue}>
      <ShiftHead side={to} />
      <h3>{to.title}</h3>
      <p>{to.sub}</p>
    </div>
  </div>
);
