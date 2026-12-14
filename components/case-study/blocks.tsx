import type { ReactNode } from "react";
import { Glyph, type GlyphName } from "./glyph";

// Building blocks of the case study page, all server components (no client JS). Styles: app/mentoring/bri/case-study.css.

/** A titled section: H2, a lead sentence, then whatever the section draws. */
export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section className="cs-section" aria-labelledby={`${id}-title`}>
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

/** "filled" and "outline" are the owner's two roles; "dashed" marks the AI, in the site's link blue. */
export function Chip({ style, children }: { style: string; children: ReactNode }) {
  return (
    <span className="cs-chip" data-style={style}>
      {children}
    </span>
  );
}

export type StepItem = {
  key: string;
  glyph: GlyphName;
  /** Top right of the card: a numbered circle or a chip. */
  corner?: ReactNode;
  /** Above the title: a small label or a chip. */
  meta?: ReactNode;
  title: string;
  sub: string;
  tone?: "emphasis" | "dark";
};

export const Num = ({ n }: { n: number | string }) => (
  <span className="cs-num" aria-hidden="true">
    {n}
  </span>
);

/** A row of cards read left to right (an ordered list), a small arrow between neighbors. Three or four
 *  across; two across (or one) on phones, where the arrows go. */
export function Steps({ items, cols }: { items: StepItem[]; cols: 3 | 4 }) {
  return (
    <ol className="cs-steps" data-cols={cols}>
      {items.map((step, i) => (
        <li className="cs-step" data-tone={step.tone} key={step.key}>
          <div className="cs-step-top">
            <span className="cs-tile">
              <Glyph name={step.glyph} />
            </span>
            {step.corner}
          </div>
          {step.meta ? <div className="cs-meta">{step.meta}</div> : null}
          <h3>{step.title}</h3>
          <p>{step.sub}</p>
          {i < items.length - 1 ? (
            <span className="cs-next" aria-hidden="true">
              <Glyph name="arrow-right" />
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** A responsive photo: AVIF first, WebP as the fallback, sizes given so phones fetch the small file.
 *  `art` is an optional narrower crop for phones. The ratio is set in CSS (the file's own ratio is not
 *  the phone's), width and height are only for the browser's reserved space. */
export function Photo({
  base,
  widths,
  sizes,
  alt,
  width,
  height,
  priority = false,
  art,
}: {
  base: string;
  widths: readonly number[];
  sizes: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  art?: { base: string; widths: readonly number[]; media: string };
}) {
  const set = (b: string, w: readonly number[], ext: string) =>
    w.map((n) => `${b}-${n}.${ext} ${n}w`).join(", ");
  const biggest = widths[widths.length - 1];
  return (
    <picture>
      {art ? (
        <>
          <source
            media={art.media}
            type="image/avif"
            srcSet={set(art.base, art.widths, "avif")}
            sizes={sizes}
          />
          <source
            media={art.media}
            type="image/webp"
            srcSet={set(art.base, art.widths, "webp")}
            sizes={sizes}
          />
        </>
      ) : null}
      <source type="image/avif" srcSet={set(base, widths, "avif")} sizes={sizes} />
      <img
        src={`${base}-${biggest}.webp`}
        srcSet={set(base, widths, "webp")}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
