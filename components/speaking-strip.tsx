import { outbound } from "@/lib/analytics";
import { CaptionText } from "@/components/caption-text";
import { MarqueeDrive } from "@/components/marquee-drive";
import { POSTER_HEIGHT, speaking, SPEAKING_TITLE, type Poster } from "@/lib/content";

const base = (slug: string) => `/assets/speaking/${slug}`;

/** The link a caption carries, if any. */
const linkOf = (poster: Poster) =>
  poster.caption.parts.find(
    (part): part is Extract<typeof part, { link: string }> =>
      typeof part !== "string" && "link" in part,
  );

function Set({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="marquee-set" aria-hidden={copy || undefined}>
      {speaking.map((poster) => {
        const link = linkOf(poster);
        return (
          <li key={poster.slug} className="poster" data-poster={poster.slug}>
            <figure>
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
              {/* The caption and meta line as text for screen readers and crawlers; sighted mouse users
                  get them on the glass card that follows the cursor (components/poster-caption.tsx). */}
              {!copy && (
                <figcaption className="sr-only">
                  <CaptionText caption={poster.caption} /> {poster.meta}
                </figcaption>
              )}
              {/* The caption's link, as a real link over the poster (the card that follows the cursor
                  cannot be clicked). The hidden copy's is out of the tab order and the accessibility tree. */}
              {link && (
                <a
                  className="poster-hit"
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  {...outbound("speaking", link.href, poster.title)}
                  {...(copy ? { "aria-hidden": true, tabIndex: -1 } : {})}
                >
                  <span className="sr-only">{link.link}</span>
                </a>
              )}
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

/** The soft ends of the strip: a white shade over a progressive blur (see .strip-fade). */
function Fade({ side }: { side: "left" | "right" }) {
  return (
    <span className={`strip-fade ${side}`} aria-hidden="true">
      {Array.from({ length: 6 }, (_, n) => (
        <i key={n} />
      ))}
    </span>
  );
}

/** Posters drifting sideways, slowly. The images are not `loading="lazy"`: the browser measures that
 *  distance without the animation's transform, so posters would drift into view still blank; they load
 *  at low priority instead (about 80 KB of AVIF at 1x for all nine).
 *
 *  The motion is a CSS-only transform animation over two identical sets (the second is a hidden copy,
 *  so the loop has no seam). Hover, touch or keyboard focus is driven by MarqueeDrive; with reduced motion it is a
 *  plain scrollable strip of the first set. */
export function SpeakingStrip() {
  return (
    <div className="marquee" role="group" aria-label={SPEAKING_TITLE} tabIndex={0}>
      <div className="marquee-track">
        <Set />
        <Set copy />
      </div>
      <MarqueeDrive />
      <Fade side="left" />
      <Fade side="right" />
    </div>
  );
}
