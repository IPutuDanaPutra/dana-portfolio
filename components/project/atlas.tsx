import type { ReactNode } from "react";
import type { Pic, Tile } from "@/lib/farmacare-pages";
import "./atlas.css";
import { Figure } from "./figure";

// The parts the pages that show an app share (server components, no client JS): a chapter of the app and the
// design-system card with its bands of image stages. Styles: components/project/atlas.css.

const base = (file: string) => `/assets/work/${file}`;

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
    <div className="at-chapter">
      <div className="pj-col">
        <p className="at-label">{label}</p>
        <h3>{title}</h3>
        <p className="pj-p">{text}</p>
      </div>
      <div className="pj-wide">
        <Figure pic={pic} slug={slug} list={list} />
      </div>
    </div>
  );
}

/** The design-system card: white, with the Mentoring noise rising from its lower edge. Holds `Band`s. */
export const Atlas = ({ children }: { children: ReactNode }) => (
  <div className="at-card">{children}</div>
);

/** A band of the card: its title and one line, then what it holds. */
export const Band = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <section className="at-band">
    <h3>{title}</h3>
    <p>{text}</p>
    {children}
  </section>
);

/** Image stages, three across; on phones a sideways scroller (native scroll-snap). Each is a gray tile with a white
 *  stage, a title and one sentence about the job the part does. */
export function Tiles({ label, items }: { label: string; items: readonly Tile[] }) {
  return (
    <div className="at-scroll" role="region" aria-label={label} tabIndex={0}>
      <ul className="at-tiles">
        {items.map((item) => (
          <li key={item.title}>
            <div className="at-stage">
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
  );
}
