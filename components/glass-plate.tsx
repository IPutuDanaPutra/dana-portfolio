"use client";

import dynamic from "next/dynamic";

// Liquid Glass (WebGL) loads on the first sign of a visitor; until then, and without WebGL2, the same plate
// is plain CSS glass.
const Glass = dynamic(() => import("./glass/glass").then((m) => m.Glass), {
  ssr: false,
  loading: () => <div className="story-plate glass-css" aria-hidden="true" />,
});

/** A glass plate that fills its parent (the parent sets the rounded shape). It is a sibling of the content,
 *  not its parent, so swapping CSS glass for the WebGL one never remounts the content or drops focus. */
export function Plate({ armed }: { armed: boolean }) {
  return armed ? (
    <Glass className="story-plate" look="clear" aria-hidden="true" />
  ) : (
    <div className="story-plate glass-css" aria-hidden="true" />
  );
}
