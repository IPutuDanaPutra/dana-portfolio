"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { redrawGlass } from "./glass/redraw";
import { GlassSurface } from "./glass-surface";
import { Icon } from "./icon";
import { useFollow } from "./use-follow";
import { useGlassArmed } from "./use-glass-armed";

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
  const [armed, arm] = useGlassArmed();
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
        arm();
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
          arm();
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
        <GlassSurface
          armed={armed}
          className="rounded-[calc(var(--spacing)*5)]"
          contentClassName="roles-glass"
        >
          {content}
        </GlassSurface>
      </div>
    </div>
  );
}
