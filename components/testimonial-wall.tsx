import { MarqueeDrive } from "@/components/marquee-drive";
import { StripFade } from "@/components/strip-fade";
import {
  WALL_DESCRIPTION,
  WALL_TITLE,
  shapeOf,
  sizeOf,
  testimonials,
  type Testimonial,
} from "@/lib/testimonials";
import { SectionHeader } from "./section-header";

function Card({ item, copy }: { item: Testimonial; copy: boolean }) {
  if (item.kind === "shot") {
    const { shot } = item;
    return (
      <figure className="voice" data-kind="shot" data-shape={shapeOf(shot)}>
        <div className="voice-mat">
          <picture>
            {shot.avif ? <source type="image/avif" srcSet={shot.avif} /> : null}
            <img
              src={shot.webp}
              alt={copy ? "" : shot.alt}
              width={shot.width}
              height={shot.height}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </div>
        <figcaption className="voice-foot" data-bare="">
          <span className="voice-who">
            <span className="voice-name">{item.who}</span>
            <span className="voice-role">{item.role}</span>
          </span>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="voice" data-kind="text" data-size={sizeOf(item.text)}>
      <blockquote className="voice-text">
        {item.text.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </blockquote>
      <figcaption className="voice-foot">
        {item.face ? (
          // eslint-disable-next-line @next/next/no-img-element -- the writer's 80px photo, shown at 40px
          <img
            className="voice-avatar"
            src={item.face}
            alt=""
            width={40}
            height={40}
            decoding="async"
            fetchPriority="low"
          />
        ) : (
          <span className="voice-avatar voice-initial" aria-hidden="true">
            {item.initial}
          </span>
        )}
        <span className="voice-who">
          <span className="voice-name">{item.who}</span>
          <span className="voice-role">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Set({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="marquee-set" aria-hidden={copy || undefined} inert={copy || undefined}>
      {testimonials().map((item) => (
        <li key={item.id}>
          <Card item={item} copy={copy} />
        </li>
      ))}
    </ul>
  );
}

/** "Wall of testimonials": cards drifting sideways at the pace of the poster strip (the same machinery: two identical
 *  sets so the loop has no seam, `MarqueeDrive` slowing it to a stop under the pointer or keyboard focus, the same soft
 *  ends). A message that exists as a screenshot is the screenshot, whole, on a calm matte; the LinkedIn recommendations are
 *  the words as written, in full. All cards are one height, none is cropped. Nothing here is a link, and there is no
 *  navigation: it moves by itself. With reduced motion it is a plain scrollable strip of the first set. Styles `.voice*`
 *  and `.marquee-voices` in globals.css. */
export function TestimonialWall() {
  return (
    <section id="testimonials">
      <SectionHeader title={WALL_TITLE} description={WALL_DESCRIPTION} />
      <div className="marquee marquee-voices" role="group" aria-label={WALL_TITLE} tabIndex={0}>
        <div className="marquee-track">
          <Set />
          <Set copy />
        </div>
        <MarqueeDrive />
        <StripFade side="left" />
        <StripFade side="right" />
      </div>
    </section>
  );
}
