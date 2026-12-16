import { Tile } from "./blocks";

/** One thank-you from a mentee, as they wrote it (lightly edited for spelling). */
export type Voice = {
  /** In English: the words, or their translation. */
  text: string;
  /** The Indonesian original, when `text` is a translation. */
  original?: string;
  who: string;
  /** Team and school or event. */
  role: string;
  /** Where it was written. */
  source: string;
};

/** What the people I mentored wrote back: a large card, and under it (if given) two more side by side. The
 *  cards share the page's hairline card and blue tile, so the only new thing is the words. */
export function Voices({ lead, more = [] }: { lead: Voice; more?: readonly Voice[] }) {
  return (
    <ul className="cs-voices">
      {[lead, ...more].map((voice, i) => (
        <li key={voice.text} data-lead={i === 0 ? "" : undefined}>
          <figure className="cs-voice">
            <Tile glyph="quote" hue="blue" />
            <blockquote>
              <p>{voice.text}</p>
              {voice.original ? (
                <p className="cs-voice-orig" lang="id">
                  {voice.original}
                </p>
              ) : null}
            </blockquote>
            <figcaption>
              <strong>{voice.who}</strong>
              <span>{voice.role}</span>
              <span>{voice.source}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
