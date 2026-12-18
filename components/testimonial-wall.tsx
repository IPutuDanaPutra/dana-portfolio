import { WALL_DESCRIPTION, WALL_TITLE, wallItems } from "@/lib/testimonials";
import { SectionHeader } from "./section-header";

/** "Wall of testimonials": the real screenshot of each message on a card built like the work cards (hairline, 28px
 *  corners, the gentle shadow), then the same fluid, noisy melt into the white under it (never over the screenshot:
 *  its last lines stay readable), then the English of what it says when we have it, and who wrote it. Nothing here is
 *  a link. Styles `.wall-*` in globals.css. */
export function TestimonialWall() {
  return (
    <section id="testimonials">
      <SectionHeader title={WALL_TITLE} description={WALL_DESCRIPTION} />
      <ul className="wall-grid">
        {wallItems.map((item) => (
          <li key={item.id} data-area={item.area}>
            <figure className="wall-card">
              <picture className="wall-shot">
                <source
                  type="image/avif"
                  srcSet={item.shot.avif}
                  sizes="(min-width: 692px) 338px, calc(100vw - 48px)"
                />
                <img
                  src={item.shot.webp}
                  alt={item.shot.alt}
                  width={item.shot.width}
                  height={item.shot.height}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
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
              <figcaption className="wall-cap">
                {item.quote ? <q className="wall-quote">{item.quote}</q> : null}
                <span className="wall-who">{item.who}</span>
                <span className="wall-meta">{item.meta}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
