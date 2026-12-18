import { outbound } from "@/lib/analytics";
import {
  RECOMMENDATIONS_HREF,
  RECOMMENDATIONS_LABEL,
  RECOMMENDATIONS_MORE,
  SHOW_RECOMMENDATIONS,
  WALL_DESCRIPTION,
  WALL_TITLE,
  recommendations,
  wallItems,
  type WallItem,
  type WallShot,
} from "@/lib/testimonials";
import { Icon } from "./icon";
import { SectionHeader } from "./section-header";

const SIZES = "(min-width: 692px) 338px, calc(100vw - 48px)";

function Shot({ shot }: { shot: WallShot }) {
  return (
    <picture className="wall-shot">
      {shot.avif ? <source type="image/avif" srcSet={shot.avif} sizes={SIZES} /> : null}
      <img
        src={shot.webp}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

function Cap({ who, meta }: { who: string; meta: string }) {
  return (
    <figcaption className="wall-cap">
      <span className="wall-who">{who}</span>
      <span className="wall-meta">{meta}</span>
    </figcaption>
  );
}

function Item({ item }: { item: WallItem }) {
  if (item.kind === "quote") {
    return (
      <figure className="wall-panel" data-feature={item.area === "f" ? "" : undefined}>
        <blockquote className="wall-big">{item.quote}</blockquote>
        <Cap who={item.who} meta={item.meta} />
      </figure>
    );
  }
  return (
    <figure className="wall-card">
      <Shot shot={item.shot} />
      <picture className="wall-frost">
        <source type="image/avif" srcSet={item.frost.avif} />
        <img
          src={item.frost.webp}
          alt=""
          width={960}
          height={160}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <Cap who={item.who} meta={item.meta} />
    </figure>
  );
}

/** The LinkedIn recommendations: four small letters in a 2x2 grid (a swipeable row on phones), each the writer's face,
 *  name and role, their warmest sentence or two in large type, and how they know the owner. The faces are what makes
 *  it human; the link leads to the full text. */
function Letters() {
  return (
    <>
      {/* the row scrolls on phones, so the wrapper is focusable (arrow keys) and named; the list inside stays a list */}
      <div
        className="wall-letters-scroll"
        role="group"
        tabIndex={0}
        aria-label={RECOMMENDATIONS_LABEL}
      >
        <ul className="wall-letters">
          {recommendations.map((rec) => (
            <li key={rec.id}>
              <figure className="wall-panel wall-letter">
                <figcaption className="wall-letter-who">
                  {/* eslint-disable-next-line @next/next/no-img-element -- the writer's 80px photo, shown at 40px */}
                  <img
                    className="wall-avatar"
                    src={rec.photo}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="wall-who">{rec.name}</span>
                  <span className="wall-meta">{rec.role}</span>
                </figcaption>
                <blockquote className="wall-letter-text">{rec.text}</blockquote>
                <p className="wall-meta wall-letter-meta">{rec.meta}</p>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <p className="wall-letters-more">
        <a
          href={RECOMMENDATIONS_HREF}
          target="_blank"
          rel="noopener"
          data-cursor-text="Open LinkedIn"
          {...outbound("testimonials", RECOMMENDATIONS_HREF, "recommendations")}
        >
          {RECOMMENDATIONS_MORE}
          <Icon name="arrow-up-right" />
        </a>
      </p>
    </>
  );
}

/** "Wall of testimonials": a bento of the testimonials the site already shows. One of the owner's English quotes opens
 *  it in large type; real screenshots, whole, follow on work-style cards (hairline, 28px corners, the gentle shadow)
 *  with the fluid melt under them (never over a screenshot: its last lines stay readable); the LinkedIn
 *  recommendations come as four small letters with the writers' faces; a second quote stands beside its screenshot as a type
 *  panel (the grain of the closing cards blooming from its foot, a big quotation mark drawn by CSS), and the wide
 *  screenshot closes. Only the link to the recommendations on LinkedIn is a link. Styles `.wall-*` in globals.css. */
export function TestimonialWall() {
  return (
    <section id="testimonials">
      <SectionHeader title={WALL_TITLE} description={WALL_DESCRIPTION} />
      <ul className="wall-grid">
        {wallItems.map((item) => (
          <li key={item.id} data-area={item.area} className="wall-cell">
            <Item item={item} />
          </li>
        ))}
        {SHOW_RECOMMENDATIONS ? (
          <li data-area="r" className="wall-cell">
            <Letters />
          </li>
        ) : null}
      </ul>
    </section>
  );
}
