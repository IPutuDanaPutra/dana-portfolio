"use client";

import Link from "next/link";
import { Plate } from "../glass-plate";
import { useGlassArmed } from "../use-glass-armed";
import { Glyph } from "./glyph";

/** The page's top bar: Liquid Glass that sits in the flow at first, then floats at the top while the page
 *  scrolls under it. A back button, then the story card's title and description; the pill is as wide and as
 *  tall as its content (up to a limit) and each line ends in an ellipsis when it does not fit. */
export function GlassBar({
  title,
  description,
  href,
  backLabel,
}: {
  title: string;
  description: string;
  href: string;
  backLabel: string;
}) {
  const [armed, arm] = useGlassArmed();
  return (
    // data-glass keeps the bar out of the picture the glass reads: its own text would otherwise be bent
    // back into the rim of the lens as smeared lines.
    <div className="cs-bar" data-glass="">
      <div className="cs-bar-pill">
        <Plate armed={armed} />
        <Link
          className="cs-bar-back"
          href={href}
          aria-label={backLabel}
          data-cursor-text="Back to stories"
          onFocus={arm}
        >
          <Glyph name="arrow-left" />
        </Link>
        <div className="cs-bar-text">
          <p className="cs-bar-title">{title}</p>
          <p className="cs-bar-desc">{description}</p>
        </div>
      </div>
    </div>
  );
}
