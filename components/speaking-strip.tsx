import { POSTER_HEIGHT, speaking, SPEAKING_TITLE } from "@/lib/content";

const base = (slug: string) => `/assets/speaking/${slug}`;

function Set({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="marquee-set" aria-hidden={copy || undefined} inert={copy || undefined}>
      {speaking.map((poster) => (
        <li key={poster.slug}>
          <picture>
            <source
              type="image/avif"
              srcSet={`${base(poster.slug)}-256.avif 1x, ${base(poster.slug)}-512.avif 2x`}
            />
            <img
              src={`${base(poster.slug)}-256.webp`}
              srcSet={`${base(poster.slug)}-256.webp 1x, ${base(poster.slug)}-512.webp 2x`}
              alt={copy ? "" : poster.alt}
              width={poster.width}
              height={POSTER_HEIGHT}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </li>
      ))}
    </ul>
  );
}

/** Posters drifting sideways, slowly. The images are not `loading="lazy"`: the browser measures that
 *  distance without the animation's transform, so posters would drift into view still blank; they load
 *  at low priority instead (about 80 KB of AVIF at 1x for all nine).
 *
 *  The motion is a CSS-only transform animation over two identical sets (the second is a hidden copy,
 *  so the loop has no seam). Hover, touch or keyboard focus pauses it; with reduced motion it is a
 *  plain scrollable strip of the first set. */
export function SpeakingStrip() {
  return (
    <div className="marquee" role="group" aria-label={SPEAKING_TITLE} tabIndex={0}>
      <div className="marquee-track">
        <Set />
        <Set copy />
      </div>
    </div>
  );
}
