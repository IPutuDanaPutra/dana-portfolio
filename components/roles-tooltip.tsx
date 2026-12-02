"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { redrawGlass } from "./glass/manager";
import { Icon } from "./icon";
import { useFollow } from "./use-follow";

const GLASS_CLASS = "roles-glass rounded-[calc(var(--spacing)*5)]";

// Liquid Glass (WebGL) is fetched on the first hover or focus, never on page load. Until it
// arrives, and without WebGL2, the same card is plain CSS glass.
const Glass = dynamic(() => import("./glass/glass").then((m) => m.Glass), {
  ssr: false,
  loading: () => <div className="roles-glass glass-css" />,
});

const OFFSET_X = 16; // px right of the pointer
const OFFSET_Y = 24; // px below the pointer

/** Roles line with a glass tooltip that follows the pointer (anchored under the line for keyboard
 *  and touch focus); Escape dismisses it. */
export function RolesTooltip({
  roles,
  title,
  text,
}: {
  roles: string;
  title: string;
  text: string;
}) {
  const id = useId();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [armed, setArmed] = useState(false);
  const [follow, setFollow] = useState(false); // sticky, so the card does not jump while fading out
  const tip = useRef<HTMLDivElement>(null);
  const pointer = useFollow(tip, OFFSET_X, OFFSET_Y);
  const open = (hover || focus) && !dismissed;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDismissed(true);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Mouse users get the glass loaded and compiled on their first move, before they reach the line.
  useEffect(() => {
    const warm = (e: globalThis.PointerEvent) => e.pointerType === "mouse" && setArmed(true);
    addEventListener("pointermove", warm, { once: true, passive: true });
    return () => removeEventListener("pointermove", warm);
  }, []);

  const content: ReactNode = (
    <>
      <span className="roles-tip-head">
        <Icon name="sparkles" />
        <span className="roles-tip-title">{title}</span>
      </span>
      <span className="roles-tip-text">{text}</span>
    </>
  );

  return (
    <div
      className="roles"
      // touch taps focus the line instead, so a tap does not flash the tooltip on pointer-up
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        pointer.snap(e.clientX, e.clientY); // appear at the pointer, do not fly in
        setFollow(true);
        setHover(true);
        setArmed(true);
      }}
      onPointerMove={(e) => e.pointerType !== "touch" && pointer.move(e.clientX, e.clientY)}
      onPointerLeave={() => {
        setHover(false);
        setDismissed(false);
      }}
    >
      <p
        tabIndex={0}
        aria-describedby={id}
        onFocus={() => {
          if (!hover) {
            setFollow(false);
            pointer.clear(); // inline would beat the stylesheet
          }
          setFocus(true);
          setArmed(true);
          redrawGlass(tip.current);
        }}
        onBlur={() => {
          setFocus(false);
          setDismissed(false);
        }}
      >
        {roles}
      </p>
      <div
        id={id}
        ref={tip}
        role="tooltip"
        className="roles-tip"
        data-open={open}
        data-follow={follow}
      >
        {armed ? (
          <Glass className={GLASS_CLASS}>{content}</Glass>
        ) : (
          <div className={`${GLASS_CLASS} glass-css`}>{content}</div>
        )}
      </div>
    </div>
  );
}
