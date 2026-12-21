import type { ReactNode } from "react";
import type { Band, Family, Panel, Question, Sticky } from "@/lib/finstar-pages";
import { Figure } from "./figure";
import type { Pic } from "@/lib/farmacare-pages";

// The parts that only the FinStar page has (server components, no client JS): the research thread, the team's FigJam
// boards rebuilt as live HTML (empathy map, persona, competitive analysis, SWOT), the six question cards, the chapters of
// the app and the design-system card. Styles: components/project/finstar.css. Neutral chrome: the colour lives in the
// stickies (the team's own pastels), in the pictures and in the colour ladders, which show FinStar's own values.

const base = (file: string) => `/assets/work/${file}`;
const set = (file: string, widths: readonly number[], ext: string) =>
  widths.map((w) => `${base(file)}-${w}.${ext} ${w}w`).join(", ");

/** The research as a thread: eleven tiles for Phase 01 and one dark tile for Phase 02. Four across, two on phones. */
export function Thread({
  label,
  steps,
  phase2,
  caption,
}: {
  label: string;
  steps: readonly string[];
  phase2: { label: string; title: string };
  caption: string;
}) {
  return (
    <div className="fs-thread">
      <ol aria-label={label}>
        {steps.map((step, i) => (
          <li key={step}>
            <span className="fs-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="fs-step">{step}</span>
          </li>
        ))}
        <li data-phase="2">
          <span className="fs-n">{phase2.label}</span>
          <span className="fs-step">{phase2.title}</span>
        </li>
      </ol>
      <p className="fs-note">{caption}</p>
    </div>
  );
}

/** One FigJam board: a soft gray card (the work cards' extension gray) with its label, title and one line, then what it holds. */
export function Board({
  id,
  label,
  title,
  text,
  children,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="fs-board" aria-labelledby={`${id}-title`}>
      <p className="fs-label">{label}</p>
      <h3 id={`${id}-title`}>{title}</h3>
      <p className="fs-board-text">{text}</p>
      {children}
    </section>
  );
}

const Stickies = ({ items }: { items: readonly Sticky[] }) => (
  <ul className="fs-stickies">
    {items.map((s) => (
      <li key={s.text} data-tone={s.tone}>
        {s.text}
      </li>
    ))}
  </ul>
);

/** White panels of stickies: three across, a sideways scroller on phones (native scroll-snap). */
export function Panels({
  panels,
  label,
  scroll,
}: {
  panels: readonly Panel[];
  label: string;
  /** Phones scroll the panels sideways; otherwise they stack. */
  scroll?: boolean;
}) {
  const grid = (
    <ul className="fs-panels" data-cols={panels.length === 4 ? 2 : panels.length}>
      {panels.map((panel) => (
        <li key={panel.title}>
          <h4>
            {panel.title}
            {panel.aside ? <span> {panel.aside}</span> : null}
          </h4>
          <Stickies items={panel.items} />
        </li>
      ))}
    </ul>
  );
  return scroll ? (
    <div className="fs-scroll" role="region" aria-label={label} tabIndex={0}>
      {grid}
    </div>
  ) : (
    grid
  );
}

export function Persona({
  label,
  name,
  who,
  quote,
  wants,
  blocks,
}: {
  label: string;
  name: string;
  who: string;
  quote: string;
  wants: { title: string; items: readonly string[] };
  blocks: { title: string; items: readonly string[] };
}) {
  return (
    <aside className="fs-persona" aria-labelledby="persona-title">
      <p className="fs-label">{label}</p>
      <h3 id="persona-title">{name}</h3>
      <p className="fs-who">{who}</p>
      <blockquote>{quote}</blockquote>
      <div className="fs-persona-lists">
        {[wants, blocks].map((list) => (
          <div key={list.title}>
            <h4>{list.title}</h4>
            <ul>
              {list.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}

/** The two apps side by side as a real table, so every pair of stickies stays on one row. Phones scroll it sideways. */
export function Compare({
  a,
  b,
  groups,
  label,
}: {
  a: string;
  b: string;
  groups: readonly { title: string; rows: readonly (readonly [Sticky, Sticky])[] }[];
  label: string;
}) {
  return (
    <div className="fs-scroll fs-compare-panel" role="region" aria-label={label} tabIndex={0}>
      <table className="fs-compare">
        <thead>
          <tr>
            <th scope="col">{a}</th>
            <th scope="col">{b}</th>
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.title}>
            <tr>
              <th scope="colgroup" colSpan={2}>
                {group.title}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row[0].text}>
                {row.map((cell) => (
                  <td key={cell.text} data-tone={cell.tone}>
                    {cell.text}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** The six question cards: the phone screen, the question, the feature it became, one line. A 3 x 2 grid; sideways on phones. */
export function Questions({
  items,
  label,
  region,
}: {
  items: readonly Question[];
  label: string;
  region: string;
}) {
  return (
    <div className="fs-scroll fs-questions-scroll" role="region" aria-label={region} tabIndex={0}>
      <ol className="fs-questions">
        {items.map((q, i) => (
          <li key={q.feature}>
            <picture>
              <source type="image/avif" srcSet={set(q.file, [236, 472], "avif")} sizes="152px" />
              <img
                src={`${base(q.file)}-472.webp`}
                srcSet={set(q.file, [236, 472], "webp")}
                sizes="152px"
                alt={q.alt}
                width={472}
                height={804}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="fs-q">
              {label} {i + 1}
            </p>
            <h3>{q.title}</h3>
            <p className="fs-feature">{q.feature}</p>
            <p className="fs-q-text">{q.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A chapter of the app: its label, title and one paragraph in the text column, then its figure. */
export function Chapter({
  label,
  title,
  text,
  pic,
  slug,
  list,
}: {
  label: string;
  title: string;
  text: string;
  pic: Pic;
  slug: string;
  list: readonly Pic[];
}) {
  return (
    <div className="fs-chapter">
      <div className="pj-col">
        <p className="fs-label">{label}</p>
        <h3>{title}</h3>
        <p className="pj-p">{text}</p>
      </div>
      <div className="pj-wide">
        <Figure pic={pic} slug={slug} list={list} />
      </div>
    </div>
  );
}

/** A ladder of ten (or thirteen) steps drawn as one SVG: the fills are presentation attributes, which the CSP allows. */
function Ladder({ name, steps }: { name: string; steps: readonly string[] }) {
  const w = 100 / steps.length;
  return (
    <span className="fs-ladder">
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        role="img"
        aria-label={`${name}, ${steps.length} steps from ${steps[0]} to ${steps[steps.length - 1]}`}
      >
        {steps.map((hex, i) => (
          <rect key={hex + i} x={i * w} y={0} width={w + 0.05} height={10} fill={hex} />
        ))}
      </svg>
    </span>
  );
}

/** The colour model: one ladder per hue (the sixth step is the key one) and the neutral scale. */
export function Foundations({
  families,
  neutral,
}: {
  families: readonly Family[];
  neutral: { name: string; steps: readonly string[] };
}) {
  return (
    <>
      <ul className="fs-families">
        {families.map((f) => (
          <li key={f.name}>
            <span className="fs-fam">{f.name}</span>
            <Ladder name={f.name} steps={f.steps} />
            <span className="fs-hex">{f.steps[5]}</span>
          </li>
        ))}
      </ul>
      <div className="fs-neutral">
        <Ladder name={neutral.name} steps={neutral.steps} />
        <p>{neutral.name}</p>
      </div>
    </>
  );
}

/** The design-system card: Foundations (live), then Atoms, Molecules, Organisms and Pages as image stages with a title
 *  and one sentence each. Three across; on phones each band is a sideways scroller. */
export function System({
  foundations,
  bands,
}: {
  foundations: {
    title: string;
    text: string;
    families: readonly Family[];
    neutral: { name: string; steps: readonly string[] };
  };
  bands: readonly Band[];
}) {
  return (
    <div className="fs-ds">
      <section className="fs-band">
        <h3>{foundations.title}</h3>
        <p>{foundations.text}</p>
        <Foundations families={foundations.families} neutral={foundations.neutral} />
      </section>
      {bands.map((band) => (
        <section className="fs-band" key={band.title}>
          <h3>{band.title}</h3>
          <p>{band.text}</p>
          <div className="fs-scroll" role="region" aria-label={band.title} tabIndex={0}>
            <ul className="fs-tiles">
              {band.items.map((item) => (
                <li key={item.title}>
                  <div className="fs-stage">
                    <picture>
                      <source
                        type="image/avif"
                        srcSet={`${base(item.file)}-414.avif 414w`}
                        sizes="188px"
                      />
                      <img
                        src={`${base(item.file)}-414.webp`}
                        srcSet={`${base(item.file)}-414.webp 414w`}
                        sizes="188px"
                        alt={item.alt}
                        width={414}
                        height={460}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
