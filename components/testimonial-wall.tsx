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

/** The recommendations the owner has on LinkedIn, in the writers' own words, as letters in one panel: the writer's face,
 *  the words, who they are and how they know the owner, a hairline between each. The faces are what makes it human. */
function Recommendations() {
  return (
    <div className="wall-panel wall-recs">
      <p className="wall-meta wall-recs-label">{RECOMMENDATIONS_LABEL}</p>
      <ul className="wall-recs-list">
        {recommendations.map((rec) => (
          <li key={rec.id}>
            <figure className="wall-rec">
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
              <figcaption className="wall-rec-who">
                <span className="wall-who">{rec.name}</span>
                <span className="wall-meta">{rec.role}</span>
              </figcaption>
              <blockquote className="wall-rec-text">
                {rec.text}
                {rec.excerpt ? <span className="wall-meta"> …</span> : null}
              </blockquote>
              <p className="wall-meta wall-rec-meta">{rec.meta}</p>
            </figure>
          </li>
        ))}
      </ul>
      <a
        className="wall-recs-more"
        href={RECOMMENDATIONS_HREF}
        target="_blank"
        rel="noopener"
        data-cursor-text="Open LinkedIn"
        {...outbound("testimonials", RECOMMENDATIONS_HREF, "recommendations")}
      >
        {RECOMMENDATIONS_MORE}
        <Icon name="arrow-up-right" />
      </a>
    </div>
  );
}

/** "Wall of testimonials": a bento of the testimonials the site already shows. One of the owner's English quotes opens
 *  it in large type; real screenshots, whole, follow on work-style cards (hairline, 28px corners, the gentle shadow)
 *  with the fluid melt under them (never over a screenshot: its last lines stay readable); the LinkedIn
 *  recommendations come as letters with the writers' faces; a second quote stands beside its screenshot as a type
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
            <Recommendations />
          </li>
        ) : null}
      </ul>
    </section>
  );
}
