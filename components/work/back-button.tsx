"use client";

import Link from "next/link";
import { Glyph } from "../case-study/glyph";
import { Plate } from "../glass-plate";
import { useGlassArmed } from "../use-glass-armed";

/** The round Liquid Glass back button above the H1 of /work, icon only; it says "Back to home" like every other
 *  detail page, to screen readers and in the cursor pill. */
export function BackButton() {
  const [armed, arm] = useGlassArmed();
  return (
    // data-glass keeps the button out of the picture the glass reads (its own arrow would smear in the rim)
    <div className="work-back" data-glass="">
      <Plate armed={armed} />
      <Link href="/" aria-label="Back to home" data-cursor-text="Back to home" onFocus={arm}>
        <Glyph name="arrow-left" />
      </Link>
    </div>
  );
}
