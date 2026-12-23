"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { Glyph } from "../case-study/glyph";
import { StillPlate } from "../glass-plate";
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
    <div className="work-back">
      <StillPlate />
      <Link
        href={href}
        aria-label={`Back to ${label}`}
        data-cursor-text={`Back to ${label}`}
        onClick={onClick}
      >
        <Glyph name="arrow-left" />
      </Link>
    </div>
  );
}
