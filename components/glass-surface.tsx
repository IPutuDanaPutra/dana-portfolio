"use client";

import type { ReactNode } from "react";
import { Plate } from "./glass-plate";

/** The host of a floating piece of Liquid Glass (the cursor pill, the tooltip, the poster caption): the shape
 *  and size come from `className` (a border radius), the layout and type of the content from
 *  `contentClassName`. The glass is a sibling of the content, so it can swap from CSS glass to WebGL without
 *  remounting the text. Every piece of glass on the site has this same plate (`.lg-plate` in globals.css). */
export function GlassSurface({
  armed,
  className = "",
  contentClassName = "",
  children,
}: {
  armed: boolean;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={`lg-surface ${className}`}>
      <Plate armed={armed} />
      <div className={`lg-content ${contentClassName}`}>{children}</div>
    </div>
  );
}
