"use client";

import Link from "next/link";
import { Plate } from "../glass-plate";
import { useGlassArmed } from "../use-glass-armed";
import { Glyph } from "./glyph";

/** The page's top bar: two separate pieces of Liquid Glass that sit in the flow at first, then float at the
 *  top while the page scrolls under them. A round back button, and next to it the story card's title and
 *  description in a pill as wide and tall as its content (up to a limit), each line ending in an ellipsis
 *  when it does not fit. */
export function GlassBar({
  title,
  description,
  href,
  backLabel,
  cursorText = "Back to stories",
}: {
  title: string;
  description: string;
  href: string;
  backLabel: string;
  /** The label of the cursor pill over the back button. */
  cursorText?: string;
}) {
  const [armed, arm] = useGlassArmed();
  return (
    // data-glass keeps the bar out of the picture the glass reads: its own text would otherwise be bent
    // back into the rim of the lens as smeared lines.
    <div className="cs-bar" data-glass="">
      <div className="cs-nav">
        <Plate armed={armed} />
        <Link
          className="cs-nav-link"
          href={href}
          aria-label={backLabel}
          data-cursor-text={cursorText}
          onFocus={arm}
        >
          <Glyph name="arrow-left" />
        </Link>
      </div>
      <div className="cs-info">
        <Plate armed={armed} />
        <div className="cs-info-text">
          <p className="cs-info-title">{title}</p>
          <p className="cs-info-desc">{description}</p>
        </div>
      </div>
    </div>
  );
}
