"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { Glyph } from "../case-study/glyph";
import { Plate } from "../glass-plate";
import { useGlassArmed } from "../use-glass-armed";
import "./back-button.css";

/** The round Liquid Glass back button above the H1 of /work and of the project pages, icon only; it says
 *  "Back to <where>" to screen readers and in the cursor pill. On a page that is reached only from another page
 *  (`history`), a visitor who came from this site goes back one step in their history; anyone else (a shared
 *  link, a search result) follows `href`. */
export function BackButton({
  href = "/",
  label = "home",
  history = false,
}: {
  href?: string;
  /** Completes "Back to ...". */
  label?: string;
  history?: boolean;
}) {
  const [armed, arm] = useGlassArmed();
  const onClick = (e: MouseEvent) => {
    if (!history || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || window.history.length < 2)
      return;
    let sameSite = false;
    try {
      sameSite = new URL(document.referrer).origin === location.origin;
    } catch {}
    if (!sameSite) return;
    e.preventDefault();
    window.history.back();
  };
  return (
    // data-glass keeps the button out of the picture the glass reads (its own arrow would smear in the rim)
    <div className="work-back" data-glass="">
      <Plate armed={armed} />
      <Link
        href={href}
        aria-label={`Back to ${label}`}
        data-cursor-text={`Back to ${label}`}
        onFocus={arm}
        onClick={onClick}
      >
        <Glyph name="arrow-left" />
      </Link>
    </div>
  );
}
