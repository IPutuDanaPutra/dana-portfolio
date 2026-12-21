import type { ReactNode } from "react";
import type { Col as TextCol, Glance, Row, Stat } from "@/lib/farmacare-pages";

// The parts of a project page (Farmacare OCR, the Design System, the framework page), all server components. Two
// columns: `.pj-col` (text) and `.pj-wide` (figures), both 644px like the home page. Styles: components/project/project.css.

export const Col = ({ children }: { children: ReactNode }) => (
  <div className="pj-col">{children}</div>
);
export const Wide = ({ children }: { children: ReactNode }) => (
  <div className="pj-wide">{children}</div>
);

/** A titled section: the H2, an optional lead line (big, bold) and paragraphs in the text column, then
 *  whatever else it holds (wrap each in `Col` or `Wide`). */
export function Section({
  id,
  title,
  gap,
  lead,
  text,
  wideHead,
  children,
}: {
  id: string;
  title: string;
  /** More air above, before a section that opens with a wide figure. */
  gap?: "large";
  lead?: string;
  text?: readonly string[];
  /** The heading sits at the left edge of the wide column (a section that is mostly figures). */
  wideHead?: boolean;
  children?: ReactNode;
}) {
  const Head = wideHead ? Wide : Col;
  return (
    <section className="pj-section" data-gap={gap} aria-labelledby={`${id}-title`}>
      <Head>
        <h2 id={`${id}-title`}>{title}</h2>
        {lead ? <p className="pj-lead">{lead}</p> : null}
        {text ? <Paragraphs items={text} /> : null}
      </Head>
      {children}
    </section>
  );
}

export const Paragraphs = ({ items }: { items: readonly string[] }) =>
  items.map((text) => (
    <p className="pj-p" key={text}>
      {text}
    </p>
  ));

/** The row under the title: role, scope, team... Four columns (three when it holds three items); two on phones. */
export const GlanceRow = ({ items }: { items: Glance }) => (
  <dl className="pj-glance" data-cols={items.length}>
    {items.map((item) => (
      <div key={item.label} data-span={item.span ? "2" : undefined}>
        <dt>{item.label}</dt>
        <dd>{item.value}</dd>
      </div>
    ))}
  </dl>
);

/** Big numbers, a thin ink rule above each and one grey line under it. `tiles`: each in a soft tile with the frosted
 *  grain rising from its lower edge, two by two (a page with four figures). `rows`: the same tiles, one per row, the
 *  number on the left and its line on the right (a page with three figures that are phrases). */
export const Stats = ({ items, tone }: { items: readonly Stat[]; tone?: "tiles" | "rows" }) => (
  <ul className="pj-stats" data-tone={tone}>
    {items.map((stat) => (
      <li key={stat.n + stat.text}>
        <span className="pj-stat-n" data-long={stat.long ? "" : undefined}>
          {stat.n}
        </span>
        <span className="pj-stat-t">{stat.text}</span>
      </li>
    ))}
  </ul>
);

/** Dated rows (or numbered ones): a short label on the left, the line on the right; stacked on phones. */
export const Rows = ({ items }: { items: readonly Row[] }) => (
  <ul className="pj-rows">
    {items.map((row) => (
      <li key={row.when + row.text}>
        <span className="pj-row-when">{row.when}</span>
        <span className="pj-row-text">
          {row.href ? (
            <a href={row.href} target="_blank" rel="noopener">
              {row.text}
            </a>
          ) : (
            row.text
          )}
        </span>
      </li>
    ))}
  </ul>
);

/** Three short columns under a thin ink rule (consistency, knowledge, execution; product, organisation, industry). */
export const Cols = ({ items }: { items: readonly TextCol[] }) => (
  <ul className="pj-cols">
    {items.map((col) => (
      <li key={col.title}>
        <h3>{col.title}</h3>
        <p>{col.text}</p>
      </li>
    ))}
  </ul>
);

/** The number that opens a decision: big, pale and purely decorative (the heading carries the meaning), so it is
 *  drawn by CSS from `data-n` and no text of it is in the page. */
export const Numeral = ({ n }: { n: number }) => (
  <span className="pj-numeral" data-n={String(n).padStart(2, "0")} aria-hidden="true" />
);
