import type { ReactNode } from "react";
import type { Barrier, FlowStep, PatternCard, Swatch } from "@/lib/basra-pages";
import { Figure } from "./figure";
import type { Pic } from "@/lib/farmacare-pages";

// The parts that only the BASRA page has (server components, no client JS): the hero panel, the barriers, the flow,
// the indicators card, the five chapters of a trip, the chapters of the app and the small design system. Styles:
// components/project/basra.css. Neutral chrome: the BASRA blue and yellow live only inside the hero panel, the pictures
// and the design-system specimen, which show BASRA's own values.

const base = (file: string) => `/assets/work/${file}`;
const set = (file: string, widths: readonly number[], ext: string) =>
  widths.map((w) => `${base(file)}-${w}.${ext} ${w}w`).join(", ");

/** "Is it safe to go?": live text over the owner's background, the three phones bleeding off the lower edge. One figure
 *  with a caption under it, like every picture of the page. */
export function BasraHero({
  kicker,
  title,
  text,
  tags,
  bg,
  phones,
  phonesNarrow,
  alt,
  caption,
}: {
  kicker: string;
  title: string;
  text: string;
  tags: readonly string[];
  bg: string;
  phones: string;
  phonesNarrow: string;
  alt: string;
  caption: string;
}) {
  const bgWidths = [640, 960, 1440] as const;
  return (
    <figure className="pj-figure">
      <div className="pj-frame bs-hero-frame">
        <div className="bs-hero">
          <picture className="bs-hero-bg">
            <source
              type="image/avif"
              srcSet={set(bg, bgWidths, "avif")}
              sizes="(min-width: 692px) 644px, 100vw"
            />
            <img
              src={`${base(bg)}-960.webp`}
              srcSet={set(bg, bgWidths, "webp")}
              sizes="(min-width: 692px) 644px, 100vw"
              alt=""
              width={1824}
              height={1200}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="bs-hero-copy">
            <p className="bs-hero-kicker">{kicker}</p>
            <h2>{title}</h2>
            <p className="bs-hero-text">{text}</p>
            <ul className="bs-hero-tags">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <picture className="bs-hero-phones">
            <source
              media="(max-width: 40rem)"
              type="image/avif"
              srcSet={set(phonesNarrow, [680, 1080], "avif")}
              sizes="100vw"
            />
            <source
              media="(max-width: 40rem)"
              type="image/webp"
              srcSet={set(phonesNarrow, [680, 1080], "webp")}
              sizes="100vw"
            />
            <source
              type="image/avif"
              srcSet={set(phones, [960, 1440], "avif")}
              sizes="(min-width: 692px) 600px, 100vw"
            />
            <img
              src={`${base(phones)}-960.webp`}
              srcSet={set(phones, [960, 1440], "webp")}
              sizes="(min-width: 692px) 600px, 100vw"
              alt={alt}
              width={1808}
              height={1195}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Five barriers, each a row under the site's ink rule: the barrier, the answer, and where it lives in the app. */
export function Barriers({ items, appLabel }: { items: readonly Barrier[]; appLabel: string }) {
  return (
    <ol className="bs-barriers">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <div>
            <p>{item.text}</p>
            <p className="bs-app">
              {appLabel}: {item.app}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The six steps, each a card with its phone screen. A 3 x 2 grid; on phones a sideways scroller (native scroll-snap). */
export function Flow({
  steps,
  stepLabel,
  label,
}: {
  steps: readonly FlowStep[];
  stepLabel: string;
  label: string;
}) {
  return (
    <div className="bs-flow-scroll" role="region" aria-label={label} tabIndex={0}>
      <ol className="bs-flow">
        {steps.map((step, i) => (
          <li key={step.title}>
            <picture>
              <source type="image/avif" srcSet={set(step.file, [236, 472], "avif")} sizes="152px" />
              <img
                src={`${base(step.file)}-472.webp`}
                srcSet={set(step.file, [236, 472], "webp")}
                sizes="152px"
                alt={step.alt}
                width={472}
                height={792}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="bs-step">
              {stepLabel} {i + 1}
            </p>
            <h3>{step.title}</h3>
            <p className="bs-step-text">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** "What sits behind 98% Safe": a gray card (the work cards' extension gray) holding six white tiles. */
export function Indicators({
  label,
  title,
  text,
  items,
}: {
  label: string;
  title: string;
  text: string;
  items: readonly string[];
}) {
  return (
    <aside className="bs-indicators" aria-labelledby="indicators-title">
      <p className="bs-label">{label}</p>
      <h2 id="indicators-title">{title}</h2>
      <p className="bs-indicators-text">{text}</p>
      <ol>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </aside>
  );
}

/** The groups of the app, one row each: the group on the left, its screens as quiet pills on the right. */
export function Groups({
  groups,
}: {
  groups: readonly { title: string; items: readonly string[] }[];
}) {
  return (
    <ul className="bs-groups">
      {groups.map((group) => (
        <li key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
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
    <div className="bs-chapter">
      <div className="pj-col">
        <p className="bs-label">{label}</p>
        <h3>{title}</h3>
        <p className="pj-p">{text}</p>
      </div>
      <div className="pj-wide">
        <Figure pic={pic} slug={slug} list={list} />
      </div>
    </div>
  );
}

/** A band of the design-system card: its title and one line, then what it holds. */
export const Band = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <section className="bs-band">
    <h3>{title}</h3>
    <p>{text}</p>
    {children}
  </section>
);

/** The 14 colours. The colour of each swatch comes from `data-token` in the CSS (the CSP forbids inline style). */
export const Swatches = ({ items }: { items: readonly Swatch[] }) => (
  <ul className="bs-swatches">
    {items.map((sw) => (
      <li key={sw.token}>
        <span className="bs-swatch" data-token={sw.token} />
        <span className="bs-swatch-name">{sw.name}</span>
        <span className="bs-swatch-hex">{sw.hex}</span>
      </li>
    ))}
  </ul>
);

/** The six patterns: an image stage, a title and one sentence. A 3 x 2 grid; on phones a sideways scroller. */
export function Patterns({ items }: { items: readonly PatternCard[] }) {
  return (
    <ul className="bs-patterns">
      {items.map((item) => (
        <li key={item.title}>
          <div className="bs-stage">
            <picture>
              <source type="image/avif" srcSet={`${base(item.file)}-414.avif 414w`} sizes="188px" />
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
  );
}

type SystemData = {
  foundations: {
    title: string;
    text: string;
    swatches: readonly Swatch[];
    type: {
      name: string;
      button: readonly [string, string];
      label: readonly [string, string];
      placeholder: readonly [string, string];
      weights: readonly string[];
    };
    radii: readonly { token: string; label: string }[];
  };
  controls: {
    title: string;
    text: string;
    chips: readonly { token: string; label: string }[];
  };
  patterns: { title: string; text: string; items: readonly PatternCard[] };
};

/** BASRA's own values, as the owner's file has them (Georama, blue and yellow, the radii and the shadow), in one card
 *  built like the work cards: white, the gray hairline, the gentle shadow and the Mentoring noise from the lower edge.
 *  Foundations and controls are live HTML (the controls are demos: hidden from assistive technology, each tile has a
 *  caption that says what it is); the patterns are the owner's crops from the screens. */
export function System({ data }: { data: SystemData }) {
  const { foundations: f, controls: c, patterns: p } = data;
  return (
    <div className="bs-ds">
      <Band title={f.title} text={f.text}>
        <Swatches items={f.swatches} />
        <div className="bs-type">
          <div className="bs-type-aa" aria-hidden="true">
            <span>Aa</span>
            <b>{f.type.name}</b>
          </div>
          <dl>
            <div>
              <dt data-w="600" data-role="button">
                {f.type.button[0]}
              </dt>
              <dd>{f.type.button[1]}</dd>
            </div>
            <div>
              <dt data-w="600" data-role="label">
                {f.type.label[0]}
              </dt>
              <dd>{f.type.label[1]}</dd>
            </div>
            <div>
              <dt data-w="400" data-role="placeholder">
                {f.type.placeholder[0]}
              </dt>
              <dd>{f.type.placeholder[1]}</dd>
            </div>
          </dl>
          <ul className="bs-weights" aria-hidden="true">
            {f.type.weights.map((w, i) => (
              <li key={w} data-w={["400", "500", "600", "700"][i]}>
                {w}
              </li>
            ))}
          </ul>
        </div>
        <ul className="bs-radii">
          {f.radii.map((r) => (
            <li key={r.token}>
              <span className="bs-radius" data-r={r.token} aria-hidden="true" />
              {r.label}
            </li>
          ))}
        </ul>
      </Band>

      <Band title={c.title} text={c.text}>
        <ul className="bs-controls">
          <li>
            <span className="bs-demo bs-btn" aria-hidden="true">
              Add to Itinerary
            </span>
            <p>Primary button, 10 radius</p>
          </li>
          <li>
            <span className="bs-demo bs-btn" data-kind="outline" aria-hidden="true">
              Yes
            </span>
            <p>Outline button</p>
          </li>
          <li>
            <span className="bs-demo bs-btn" data-kind="disabled" aria-hidden="true">
              Next
            </span>
            <p>Disabled button</p>
          </li>
          <li>
            <span className="bs-demo bs-field" aria-hidden="true">
              <b>Label</b>
              <i>Placeholder</i>
            </span>
            <p>Text field, underline style</p>
          </li>
          <li>
            <span className="bs-demo bs-checks" aria-hidden="true">
              <i />
              <i data-on="" />
            </span>
            <p>Checkbox, 6 radius, yellow</p>
          </li>
          <li>
            <span className="bs-demo bs-score" aria-hidden="true">
              <b>98% Safe</b>
              <i>Read Less</i>
            </span>
            <p>Safety score and link</p>
          </li>
          <li className="bs-controls-wide">
            <span className="bs-demo bs-chips" aria-hidden="true">
              {c.chips.map((chip) => (
                <i key={chip.token} data-token={chip.token}>
                  {chip.label}
                </i>
              ))}
            </span>
            <p>Category chips, 20 radius</p>
          </li>
        </ul>
      </Band>

      <Band title={p.title} text={p.text}>
        <div className="bs-patterns-scroll" role="region" aria-label={p.title} tabIndex={0}>
          <Patterns items={p.items} />
        </div>
      </Band>
    </div>
  );
}
