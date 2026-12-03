import type { Poster } from "@/lib/content";

/** A poster's caption. Plain text for the page's own text (the screen-reader and crawler copy); with
 *  `visual`, the favicon and the logo too (the card that follows the cursor). The emoji is decoration. */
export function CaptionText({
  caption,
  visual = false,
}: {
  caption: Poster["caption"];
  visual?: boolean;
}) {
  return (
    <>
      <span aria-hidden="true">{caption.emoji}</span>{" "}
      {caption.parts.map((part, index) => {
        if (typeof part === "string") return part;
        if ("link" in part)
          return visual ? (
            <span key={index} className="poster-cap-link">
              {/* eslint-disable-next-line @next/next/no-img-element -- 16px favicon, self-hosted */}
              <img src={part.icon} alt="" width={16} height={16} />
              {part.link}
            </span>
          ) : (
            part.link
          );
        return visual ? (
          // eslint-disable-next-line @next/next/no-img-element -- official SVG logo, self-hosted
          <img
            key={index}
            className="poster-cap-logo"
            src={part.logo}
            alt=""
            width={part.width}
            height={part.height}
          />
        ) : (
          part.alt
        );
      })}
    </>
  );
}
