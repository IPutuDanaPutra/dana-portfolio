"use client";

import { useEffect } from "react";

const RISE = "0 28px";
const MS = 900;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const STEP_MS = 70; // between pieces that arrive together (two cards of a row)
const FAST = 1.4; // px per ms: a flick, not reading

/** Pieces of the page (`targets`, a selector) rise into place the first time they are scrolled to. Text also fades in;
 *  a piece with pictures only moves, because a picture that fades in looks like one that loads late. Once: scrolling
 *  back up never hides or replays anything, and a fast scroll finds everything already there. Only text below the
 *  first screen is ever hidden, and only by this script, so the first paint, search engines and a page without script
 *  have everything. Opacity and `translate` alone, so the compositor runs it. Nothing happens with reduced motion. */
export function Reveal({ targets }: { targets: string }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Set(document.querySelectorAll<HTMLElement>(targets));
    let first = true;
    let speed = 0;
    let last = { y: scrollY, t: performance.now() };

    const show = (el: HTMLElement) => {
      delete el.dataset.reveal;
      waiting.delete(el);
      watch.unobserve(el);
    };
    const watch = new IntersectionObserver((entries) => {
      if (first) {
        first = false;
        for (const { target, boundingClientRect } of entries) {
          const el = target as HTMLElement;
          if (boundingClientRect.top <= innerHeight) show(el);
          else if (!el.querySelector("picture, .org-logo")) el.dataset.reveal = "";
        }
        return;
      }
      entries
        .filter((e) => e.isIntersecting)
        .forEach(({ target }, i) => {
          const el = target as HTMLElement;
          const fades = "reveal" in el.dataset;
          show(el);
          if (speed > FAST) return;
          el.animate(
            [
              { translate: RISE, ...(fades && { opacity: 0 }) },
              { translate: "0 0", ...(fades && { opacity: 1 }) },
            ],
            { duration: MS, easing: EASE, delay: Math.min(i, 3) * STEP_MS, fill: "backwards" },
          );
        });
    });
    // A flick or a jump (End, a link) shows what it passes and the next screens at once, ahead of the scroll
    const onScroll = () => {
      const now = { y: scrollY, t: performance.now() };
      const moved = Math.abs(now.y - last.y);
      speed = moved > innerHeight ? Infinity : moved / Math.max(8, now.t - last.t); // a whole screen in one step is a jump
      last = now;
      if (speed > FAST)
        for (const el of [...waiting])
          if (el.getBoundingClientRect().top < innerHeight * 2.5) show(el);
      if (!waiting.size) removeEventListener("scroll", onScroll);
    };
    waiting.forEach((el) => watch.observe(el));
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      watch.disconnect();
      removeEventListener("scroll", onScroll);
      waiting.forEach((el) => delete el.dataset.reveal);
    };
  }, [targets]);
  return null;
}
