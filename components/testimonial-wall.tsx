import { WALL_DESCRIPTION, WALL_TITLE, wallItems, type WallShot } from "@/lib/testimonials";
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

/** "Wall of testimonials": a bento of the testimonials the site already shows. One of the owner's English quotes opens
 *  it in large type; real screenshots, whole, follow on work-style cards (hairline, 28px
 *  corners, the gentle shadow) with the fluid melt under them (never over a screenshot: its last lines stay readable);
 *  a second quote stands beside its screenshot as a type panel (the grain of the closing cards blooming from its foot,
 *  a big quotation mark drawn by CSS), and the wide one closes. Nothing here is a link. Styles `.wall-*` in globals.css. */
export function TestimonialWall() {
  return (
    <section id="testimonials">
      <SectionHeader title={WALL_TITLE} description={WALL_DESCRIPTION} />
      <ul className="wall-grid">
        {wallItems.map((item) => (
          <li key={item.id} data-area={item.area}>
            {item.kind === "quote" ? (
              <figure className="wall-panel" data-feature={item.area === "f" ? "" : undefined}>
                <blockquote className="wall-big">{item.quote}</blockquote>
                <figcaption className="wall-cap">
                  <span className="wall-who">{item.who}</span>
                  <span className="wall-meta">{item.meta}</span>
                </figcaption>
              </figure>
            ) : (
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
                <figcaption className="wall-cap">
                  <span className="wall-who">{item.who}</span>
                  <span className="wall-meta">{item.meta}</span>
                </figcaption>
              </figure>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
