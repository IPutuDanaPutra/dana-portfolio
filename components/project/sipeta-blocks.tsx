import type { Colour, Step } from "@/lib/sipeta-pages";

// The parts that only the SIPETA page has (server components, no client JS): the five-screen journey and the live
// colour treemap. Styles: components/project/sipeta.css. Neutral chrome: the SIPETA green lives in the pictures, in the
// colour specimen and in the one small green arrow between two screens.

const base = (file: string) => `/assets/work/${file}`;
const set = (file: string, ext: string) =>
  `${base(file)}-207.${ext} 207w, ${base(file)}-414.${ext} 414w`;

/** Five real screens in order, a small green arrow between neighbours, a number and a label under each. In one row on
 *  desktop; on phones a sideways scroller (native scroll-snap). The strip is a reading of the screens, not a documented
 *  user flow. */
export function Journey({ steps, label }: { steps: readonly Step[]; label: string }) {
  return (
    <div className="sp-journey-scroll" role="region" aria-label={label} tabIndex={0}>
      <ol className="sp-journey">
        {steps.map((step, i) => (
          <li key={step.n}>
            <picture>
              <source
                type="image/avif"
                srcSet={set(step.file, "avif")}
                sizes="(min-width: 40.0625rem) 112px, 148px"
              />
              <img
                src={`${base(step.file)}-414.webp`}
                srcSet={set(step.file, "webp")}
                sizes="(min-width: 40.0625rem) 112px, 148px"
                alt={step.alt}
                width={414}
                height={896}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="sp-n">{step.n}</p>
            <p className="sp-step">{step.label}</p>
            {i < steps.length - 1 ? (
              <svg className="sp-arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h9.5M8.5 4l4 4-4 4" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The file's eight colours as a treemap: three rows of rounded tiles whose widths are their shares, the hex written
 *  in each (real text, so it can be read and copied). Widths come from `data-g` and colours from `data-hex` in the CSS
 *  (the CSP forbids inline style). */
export function Palette({ colours }: { colours: readonly Colour[] }) {
  return (
    <div className="sp-palette">
      {([1, 2, 3] as const).map((row) => (
        <ul key={row} data-row={row}>
          {colours
            .filter((c) => c.row === row)
            .map((c) => (
              <li key={c.hex} data-hex={c.hex} data-g={c.g}>
                {c.hex}
              </li>
            ))}
        </ul>
      ))}
    </div>
  );
}
