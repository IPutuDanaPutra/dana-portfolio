import Link from "next/link";
import { Plate } from "../glass-plate";
import { Glyph } from "./glyph";

/** The page's top bar (the back button is always "Back to home"; `href` is the section it returns to): two separate pieces of Liquid Glass that sit in the flow at first, then float at the
 *  top while the page scrolls under them. A round back button, and next to it the story card's title and
 *  description in a pill as wide and tall as its content (up to a limit), each line ending in an ellipsis
 *  when it does not fit. */
export function GlassBar({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <div className="cs-bar">
      <div className="cs-nav">
        <Plate />
        <Link
          className="cs-nav-link"
          href={href}
          aria-label="Back to home"
          data-cursor-text="Back to home"
        >
          <Glyph name="arrow-left" />
        </Link>
      </div>
      <div className="cs-info">
        <Plate />
        <div className="cs-info-text">
          <p className="cs-info-title">{title}</p>
          <p className="cs-info-desc">{description}</p>
        </div>
      </div>
    </div>
  );
}
