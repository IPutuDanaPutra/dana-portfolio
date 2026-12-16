import { Tile } from "./blocks";

/** A screenshot of the message itself, baked as `<file>-<w1>` and `<file>-<w2>` (.avif and .webp) in
 *  public/assets/mentoring/: the first is the size it is shown at, the second is for sharp screens. */
export type VoiceShot = {
  file: string;
  widths: readonly [number, number];
  width: number;
  height: number;
  alt: string;
};

/** What a mentee wrote back, in their own words. `quotes` is the English of what the screenshot says in
 *  Indonesian: with it the card is split (screenshot left, words right), without it the screenshot stands
 *  alone, centered. */
export function Voices({
  shot,
  quotes,
  who,
  role,
  source,
}: {
  shot: VoiceShot;
  quotes?: readonly { text: string; who: string }[];
  who: string;
  role: string;
  source: string;
}) {
  const base = `/assets/mentoring/${shot.file}`;
  const [w1, w2] = shot.widths;
  const set = (ext: string) => `${base}-${w1}.${ext} 1x, ${base}-${w2}.${ext} 2x`;
  return (
    <figure className="cs-voice" data-split={quotes ? "" : undefined}>
      <Tile glyph="quote" hue="blue" />
      <div className="cs-voice-shot">
        <picture>
          <source type="image/avif" srcSet={set("avif")} />
          <img
            src={`${base}-${w1}.webp`}
            srcSet={set("webp")}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      {quotes ? (
        <div className="cs-voice-words">
          <p className="cs-kicker">In English</p>
          <ul>
            {quotes.map((quote) => (
              <li key={quote.who}>
                <blockquote>
                  <p>{quote.text}</p>
                </blockquote>
                <span>{quote.who}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <figcaption>
        <strong>{who}</strong>
        <span>{role}</span>
        <span>{source}</span>
      </figcaption>
    </figure>
  );
}
