"use client";

import { useEffect } from "react";

const RISE = "0 20px";
const MS = 900;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const STEP_MS = 80; // between pieces that arrive together (two cards of a row)

/** Pieces of the page (`targets`, a selector) rise a little and fade in the first time they are scrolled to. Once:
 *  scrolling back up never hides or replays anything. Only what is below the first screen is ever hidden, and only by
 *  this script, so the first paint, search engines and a page without script have everything. Opacity and
 *  `translate` alone, so the compositor runs it. Nothing happens with reduced motion. */
export function Reveal({ targets }: { targets: string }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Set(document.querySelectorAll<HTMLElement>(targets));
    let first = true;
    const show = (el: HTMLElement) => {
      delete el.dataset.reveal;
      waiting.delete(el);
      watch.unobserve(el);
    };
    const watch = new IntersectionObserver(
      (entries) => {
        if (first) {
          first = false;
          for (const { target, boundingClientRect } of entries)
            if (boundingClientRect.top > innerHeight) (target as HTMLElement).dataset.reveal = "";
            else show(target as HTMLElement);
          return;
        }
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        const last = seen.at(-1);
        if (!last) return;
        // A jump (End, a link, a fast flick) can pass pieces without ever showing them: they are simply there
        for (const el of [...waiting])
          if (
            !seen.includes(el) &&
            el.compareDocumentPosition(last) & Node.DOCUMENT_POSITION_FOLLOWING
          )
            show(el);
        seen.forEach((el, i) => {
          show(el);
          el.animate(
            [
              { opacity: 0, translate: RISE },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: MS, easing: EASE, delay: Math.min(i, 3) * STEP_MS, fill: "backwards" },
          );
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    waiting.forEach((el) => watch.observe(el));
    return () => {
      watch.disconnect();
      waiting.forEach((el) => delete el.dataset.reveal);
    };
  }, [targets]);
  return null;
}
