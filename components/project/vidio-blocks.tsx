import type { Finding, Stage, Step, Swatch } from "@/lib/vidio-pages";

// The parts that only the Vidio page has (server components, no client JS): the five research findings, the four-screen
// flow, the colour treemap and the design-system stages. Styles: components/project/vidio.css. Neutral chrome: the Vidio
// red lives in the pictures, in the colour specimen, in the three dots of "3 of 3" and in the arrows of the flow.

const base = (file: string) => `/assets/work/${file}`;

/** The research findings: a "3 of 3" tag with one red dot for each of the three people, then the finding, what the
 *  design does about it and where to see it. Side by side on desktop, stacked on phones. */
export const Findings = ({ items }: { items: readonly Finding[] }) => (
  <ul className="vd-findings">
    {items.map((f) => (
      <li key={f.title}>
        <p className="vd-tag">
          <span className="vd-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {f.tag}
        </p>
        <div>
          <h3>{f.title}</h3>
          <p className="vd-answer">{f.text}</p>
          <p className="vd-where">{f.where}</p>
        </div>
      </li>
    ))}
  </ul>
);

/** Four real screens in order, a small red arrow between neighbours, a number and a label under each. One row on
 *  desktop; on phones a sideways scroller (native scroll-snap). The strip is a reading of the screens, not a documented
 *  user flow. */
export function Flow({ steps, label }: { steps: readonly Step[]; label: string }) {
  const set = (file: string, ext: string) =>
    `${base(file)}-280.${ext} 280w, ${base(file)}-560.${ext} 560w`;
  const sizes = "(min-width: 40.0625rem) 143px, 152px";
  return (
    <div className="vd-flow-scroll" role="region" aria-label={label} tabIndex={0}>
      <ol className="vd-flow">
        {steps.map((step, i) => (
          <li key={step.n}>
            <picture>
              <source type="image/avif" srcSet={set(step.file, "avif")} sizes={sizes} />
              <img
                src={`${base(step.file)}-560.webp`}
                srcSet={set(step.file, "webp")}
                sizes={sizes}
                alt={step.alt}
                width={560}
                height={364}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="vd-n">{step.n}</p>
            <p className="vd-step">{step.label}</p>
            {i < steps.length - 1 ? (
              <svg className="vd-arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h9.5M8.5 4l4 4-4 4" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The file's colours as a treemap: three rows of rounded tiles whose widths are their shares, the hex (and the job of
 *  the colour) written in each, as real text. Widths come from `data-g` and colours from `data-hex` in the CSS (the CSP
 *  forbids inline style). */
export function Swatches({ colours }: { colours: readonly Swatch[] }) {
  return (
    <div className="vd-swatches">
      {([1, 2, 3] as const).map((row) => (
        <ul key={row} data-row={row}>
          {colours
            .filter((c) => c.row === row)
            .map((c) => (
              <li key={c.hex} data-hex={c.hex} data-g={c.g}>
                <span className="vd-hex">{c.hex}</span>
                {c.role ? <span className="vd-role">{c.role}</span> : null}
              </li>
            ))}
        </ul>
      ))}
    </div>
  );
}

const picture = (item: Stage, sizes: string) => (
  <picture>
    <source
      type="image/avif"
      srcSet={`${base(item.file)}-${item.baked}.avif ${item.baked}w`}
      sizes={sizes}
    />
    <img
      src={`${base(item.file)}-${item.baked}.webp`}
      srcSet={`${base(item.file)}-${item.baked}.webp ${item.baked}w`}
      sizes={sizes}
      alt={item.alt}
      width={item.w}
      height={item.h}
      loading="lazy"
      decoding="async"
    />
  </picture>
);

/** The stages of one band of the design-system card, in order. The roughly square ones sit two across (a sideways
 *  scroller on phones); a wide crop (`strip`) takes a whole row of the card, and on phones the thinnest ones scroll
 *  sideways inside their own tile. */
export function Stages({ label, items }: { label: string; items: readonly Stage[] }) {
  const runs: { key: string; strip: boolean; items: Stage[] }[] = [];
  for (const item of items) {
    const strip = Boolean(item.strip);
    const last = runs.at(-1);
    if (last && !strip && !last.strip) last.items.push(item);
    else runs.push({ key: item.file, strip, items: [item] });
  }
  return (
    <div className="vd-stages">
      {runs.map((run) =>
        run.strip ? (
          <ul className="vd-strips" key={run.key}>
            {run.items.map((item) => (
              <li key={item.file}>
                <div
                  className="vd-stage"
                  data-scroll={item.scroll}
                  role="region"
                  aria-label={item.title}
                  tabIndex={0}
                >
                  {picture(item, "(min-width: 40.0625rem) 564px, 100vw")}
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="vd-scroll" key={run.key} role="region" aria-label={label} tabIndex={0}>
            <ul className="vd-grid">
              {run.items.map((item) => (
                <li key={item.file}>
                  <div className="vd-stage">
                    {picture(item, "(min-width: 40.0625rem) 264px, 244px")}
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ),
      )}
    </div>
  );
}
