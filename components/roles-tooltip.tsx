"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Icon } from "./icon";

const GLASS_CLASS = "roles-glass rounded-[calc(var(--spacing)*5)]";

// Liquid Glass (WebGL) is fetched on the first hover or focus, never on page load. Until it
// arrives, and without WebGL2, the same card is plain CSS glass.
const GlassCard = dynamic(() => import("./liquid-glass/glass-card"), {
  ssr: false,
  loading: () => <div className="roles-glass roles-glass-css" />,
});

const OFFSET_X = 16; // px right of the pointer
const OFFSET_Y = 24; // px below the pointer
const EDGE = 8; // px kept clear of the viewport edge
const FOLLOW_MS = 60; // time constant of the smoothing: larger trails the pointer more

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
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const open = (hover || focus) && !dismissed;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDismissed(true);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Mouse users get the glass loaded and compiled on their first move, before they reach the line.
  useEffect(() => {
    const warm = (e: globalThis.PointerEvent) => e.pointerType === "mouse" && setArmed(true);
    addEventListener("pointermove", warm, { once: true, passive: true });
    return () => removeEventListener("pointermove", warm);
  }, []);

  // Where the card goes for a pointer at (x, y): beside it, flipped when it would leave the viewport.
  const place = (x: number, y: number) => {
    const el = tip.current;
    if (!el) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    const left = Math.max(EDGE, Math.min(x + OFFSET_X, innerWidth - w - EDGE));
    const below = y + OFFSET_Y;
    target.current = { x: left, y: below + h + EDGE > innerHeight ? y - h - OFFSET_X : below };
  };

  // The glass only re-reads the page behind it when it is told (or at most every 120 ms), so a
  // card that slides under it needs this nudge every frame to stay in step with its picture.
  const nudge = () =>
    tip.current?.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));

  const draw = (now: number, last: number) => {
    const el = tip.current;
    if (!el) return;
    const t = target.current;
    const c = current.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = reduce ? 1 : 1 - Math.exp(-(now - last) / FOLLOW_MS);
    c.x += (t.x - c.x) * k;
    c.y += (t.y - c.y) * k;
    el.style.translate = `${c.x}px ${c.y}px`;
    if (Math.abs(t.x - c.x) > 0.1 || Math.abs(t.y - c.y) > 0.1) {
      frame.current = requestAnimationFrame((n) => draw(n, now));
    }
    // After the next frame is queued, so the glass draws after this callback in that frame and
    // reads the position just written, not the one before it.
    nudge();
  };

  const follows = (e: PointerEvent) => {
    place(e.clientX, e.clientY);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame((n) => draw(n, n - 16));
  };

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
        place(e.clientX, e.clientY);
        current.current = { ...target.current }; // appear at the pointer, do not fly in
        if (tip.current)
          tip.current.style.translate = `${current.current.x}px ${current.current.y}px`;
        setFollow(true);
        setHover(true);
        setArmed(true);
      }}
      onPointerMove={(e) => e.pointerType !== "touch" && follows(e)}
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
            if (tip.current) tip.current.style.translate = ""; // inline would beat the stylesheet
          }
          setFocus(true);
          setArmed(true);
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
          <GlassCard className={GLASS_CLASS}>{content}</GlassCard>
        ) : (
          <div className={`${GLASS_CLASS} roles-glass-css`}>{content}</div>
        )}
      </div>
    </div>
  );
}
