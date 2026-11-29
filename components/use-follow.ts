"use client";

import { useEffect, useRef, type RefObject } from "react";

const EDGE = 8; // px kept clear of the viewport edge
const FOLLOW_MS = 60; // time constant of the smoothing: larger trails the pointer more

/** Makes a fixed-position element trail the pointer: beside it, flipped when it would leave the
 *  viewport, smoothed per frame through the `translate` property (which composes with the
 *  element's own `transform` animation). The Liquid Glass kit re-reads the page behind it only
 *  when told (or every 120 ms), so each frame also dispatches `glass-measure` on its host. */
export function useFollow(
  ref: RefObject<HTMLElement | null>,
  offsetX: number, // px right of the pointer
  offsetY: number, // px below the pointer
) {
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const place = (x: number, y: number) => {
    const el = ref.current;
    if (!el) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    const left = Math.max(EDGE, Math.min(x + offsetX, innerWidth - w - EDGE));
    const below = y + offsetY;
    target.current = { x: left, y: below + h + EDGE > innerHeight ? y - h - offsetX : below };
  };

  const nudge = () =>
    ref.current?.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));

  const draw = (now: number, last: number) => {
    const el = ref.current;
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

  return {
    /** Jump to the pointer, no glide: for the moment the element appears. */
    snap(x: number, y: number) {
      place(x, y);
      current.current = { ...target.current };
      if (ref.current)
        ref.current.style.translate = `${current.current.x}px ${current.current.y}px`;
    },
    /** Glide toward the pointer. */
    move(x: number, y: number) {
      place(x, y);
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame((n) => draw(n, n - 16));
    },
    /** Drop the inline position so the stylesheet's own placement applies again. */
    clear() {
      if (ref.current) ref.current.style.translate = "";
    },
  };
}
