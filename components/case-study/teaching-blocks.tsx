import type { ReactNode } from "react";
import { Chip, Num, Tile } from "./blocks";
import { Glyph, type GlyphName } from "./glyph";

// Blocks of the teaching case studies (the GEMASTIK page), all server components. Styles: app/mentoring/
// case-study.css (shared) and app/mentoring/gemastik/gemastik.css. Same rules as blocks.tsx: neutral cards,
// Apple blue for what matters, one green check, the aurora card for the one idea of a section.

const Arrow = () => (
  <span className="cs-next" aria-hidden="true">
    <Glyph name="arrow-right" />
  </span>
);

/** The team's weeks next to the mentor's: a label with its date, a quiet card for the team, a ringed card
 *  for the mentor, and one highlighted bar for the result. */
export function Lane({
  rows,
  final,
}: {
  rows: readonly { label: string; date: string; team: string; me: string }[];
  final: { label: string; text: string };
}) {
  return (
    <ol className="cs-lane">
      {rows.map((row) => (
        <li
          key={row.label}
          className="cs-lane-row"
          data-live={row.label.startsWith("Session") ? "" : undefined}
        >
          <div className="cs-lane-when">
            <p className="cs-kicker">{row.label}</p>
            {row.date ? <p className="cs-lane-date">{row.date}</p> : null}
          </div>
          <div className="cs-lane-team">
            <p className="cs-lane-tag">The team</p>
            <p>{row.team}</p>
          </div>
          <div className="cs-lane-me">
            <p className="cs-lane-tag">Me</p>
            <p>{row.me}</p>
          </div>
        </li>
      ))}
      <li className="cs-card cs-lane-final" data-tone="strong">
        <Tile glyph="trophy" hue="neutral" />
        <p className="cs-lane-final-label">{final.label}</p>
        <p className="cs-lane-final-text">{final.text}</p>
      </li>
    </ol>
  );
}

/** Several voices that ask one thing: light cards that point at the highlighted question. */
export function JuryConverge({
  cards,
  result,
}: {
  cards: readonly { juror: string; tone: string; text: string }[];
  result: { glyph: GlyphName; title: string; sub: string };
}) {
  return (
    <div className="cs-jury">
      <ul className="cs-jury-cards">
        {cards.map((card) => (
          <li key={card.juror} className="cs-card">
            <div className="cs-jury-top">
              <p className="cs-kicker">{card.juror}</p>
              <Chip style="outline">{card.tone}</Chip>
            </div>
            <p className="cs-jury-text">{card.text}</p>
          </li>
        ))}
      </ul>
      <svg
        className="cs-jury-lines"
        viewBox="0 0 56 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 16.7C28 16.7 28 50 56 50M0 50H56M0 83.3C28 83.3 28 50 56 50" />
      </svg>
      <Arrow />
      <div className="cs-card" data-tone="strong">
        <Tile glyph={result.glyph} hue="neutral" />
        <h3>{result.title}</h3>
        <p>{result.sub}</p>
      </div>
    </div>
  );
}

type Point = { title: string; sub: string };

/** What held up and what would not: a quiet card with green checks, a ringed card with dashed circles. */
export function StrongShaky({
  strong,
  shaky,
}: {
  strong: readonly Point[];
  shaky: readonly Point[];
}) {
  const list = (items: readonly Point[], glyph: GlyphName, mark: string) => (
    <ul className="cs-points">
      {items.map((item) => (
        <li key={item.title}>
          <span className="cs-mark" data-mark={mark} aria-hidden="true">
            <Glyph name={glyph} />
          </span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.sub}</p>
          </div>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="cs-diag">
      <div className="cs-card">
        <p className="cs-kicker">Strong</p>
        {list(strong, "check", "ok")}
      </div>
      <div className="cs-card" data-tone="emphasis">
        <p className="cs-kicker">Shaky</p>
        {list(shaky, "circle-dashed", "open")}
      </div>
    </div>
  );
}

const hourGlyphs: GlyphName[] = [
  "heart",
  "calculator",
  "message-circle-question",
  "list-checks",
  "flag",
];

/** The hour as one strip (a segment per block, as long as the block) over a list of blocks: a big minute count, what it was for, and a bar as long as the block is of
 *  the longest (25 minutes); the longest is blue. Widths come from `data-min` in the CSS (no style attribute). */
export function AgendaRows({
  rows,
}: {
  rows: readonly { minutes: number; title: string; text: string; longest: boolean }[];
}) {
  return (
    <>
      <div className="cs-hour" aria-hidden="true">
        {rows.map((row, i) => (
          <span key={row.title} data-min={row.minutes} data-longest={row.longest ? "" : undefined}>
            <Glyph name={hourGlyphs[i] ?? "flag"} />
            <b>{row.minutes}</b>
          </span>
        ))}
      </div>
      <ol className="cs-agenda">
        {rows.map((row) => (
          <li key={row.title}>
            <p className="cs-min">
              <span>{row.minutes}</span> min
            </p>
            <div className="cs-agenda-body">
              <h3>{row.title}</h3>
              <p>{row.text}</p>
            </div>
            <span className="cs-meter" aria-hidden="true">
              <span data-min={row.minutes} data-longest={row.longest ? "" : undefined} />
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Numbered rows: the question that was asked, and next to it what the team saw. */
export function QuestionRows({
  heads,
  rows,
}: {
  heads: readonly [string, string];
  rows: readonly { n: number; label: string; question: string; answer: string }[];
}) {
  return (
    <>
      <div className="cs-qheads" aria-hidden="true">
        <span>{heads[0]}</span>
        <span>{heads[1]}</span>
      </div>
      <ol className="cs-questions">
        {rows.map((row) => (
          <li key={row.n} data-hue="blue">
            <Num n={row.n} />
            <div>
              <p className="cs-kicker">{row.label}</p>
              <h3>{row.question}</h3>
            </div>
            <span className="cs-pill">
              <span className="sr-only">{heads[1]}: </span>
              {row.answer}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

/** A quiet card, an arrow, a ringed card, row after row. `tags` label the two sides on every row; `heads`
 *  label the columns once (they go on phones, where each row stacks). */
export function PairRows({
  rows,
  tags,
  heads,
}: {
  rows: readonly { leftKicker?: string; left: string; right: string }[];
  tags?: readonly [string, string];
  heads?: readonly [string, string];
}) {
  return (
    <>
      {heads ? (
        <div className="cs-qheads cs-pair-heads" aria-hidden="true">
          <span>{heads[0]}</span>
          <span>{heads[1]}</span>
        </div>
      ) : null}
      <ul className="cs-pairs">
        {rows.map((row) => (
          <li key={row.left}>
            <div className="cs-pair-left">
              {tags ? <p className="cs-lane-tag">{tags[0]}</p> : null}
              {row.leftKicker ? <p className="cs-kicker">{row.leftKicker}</p> : null}
              <p>{row.left}</p>
            </div>
            <Arrow />
            <div className="cs-pair-right">
              {tags ? <p className="cs-lane-tag">{tags[1]}</p> : null}
              <p>{row.right}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** One line worth remembering, set large with a blue rule. */
export const PullQuote = ({ text, caption }: { text: string; caption: string }) => (
  <figure className="cs-quote">
    <blockquote>
      <p>“{text}”</p>
    </blockquote>
    <figcaption>{caption}</figcaption>
  </figure>
);

/** Two cards side by side; the second is the one with the ring. */
export function TwoCards({
  items,
}: {
  items: readonly { glyph: GlyphName; title: string; sub: string; art?: ReactNode }[];
}): ReactNode {
  return (
    <div className="cs-two">
      {items.map((item, i) => (
        <div
          key={item.title}
          className="cs-card"
          data-hue={i ? "blue" : undefined}
          data-tone={i ? "emphasis" : undefined}
        >
          {item.art ? (
            <div className="cs-two-art">{item.art}</div>
          ) : (
            <Tile glyph={item.glyph} hue={i ? "blue" : "neutral"} />
          )}
          <h3>{item.title}</h3>
          <p>{item.sub}</p>
        </div>
      ))}
    </div>
  );
}
