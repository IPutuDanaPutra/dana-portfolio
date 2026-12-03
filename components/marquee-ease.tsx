"use client";

import { useEffect } from "react";
import { refreshGlass } from "./glass/redraw";

const EASE_S = 0.45; // time constant: the strip is about 95% stopped (or back up to speed) after three of these

/** Slows the strip to a stop under the pointer or keyboard focus and eases it back up to speed on leaving,
 *  instead of freezing on the spot. It only changes the CSS animation's playback rate. Without script, or
 *  with reduced motion (no animation), the CSS pause applies. */
export function MarqueeEase() {
  useEffect(() => {
    const marquee = document.querySelector<HTMLElement>(".marquee");
    const animation = marquee?.querySelector(".marquee-track")?.getAnimations()[0];
    if (!marquee || !animation) return;
    marquee.dataset.ease = "";

    let rate = 1;
    let last = 0;
    let frame = 0;
    const step = (now: number) => {
      const target = marquee.matches(":hover, :focus-within") ? 0 : 1;
      rate += (target - rate) * (1 - Math.exp(-(now - last) / 1000 / EASE_S));
      last = now;
      const settled = Math.abs(target - rate) < 0.003;
      animation.updatePlaybackRate(settled ? target : rate);
      if (!settled) {
        frame = requestAnimationFrame(step);
        return;
      }
      frame = 0;
      // The glass over the strip painted its backdrop while it still moved: read the settled posters.
      if (target === 0) refreshGlass(marquee);
    };
    const go = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const events = ["pointerenter", "pointerleave", "focusin", "focusout"] as const;
    events.forEach((type) => marquee.addEventListener(type, go));
    return () => {
      events.forEach((type) => marquee.removeEventListener(type, go));
      cancelAnimationFrame(frame);
      animation.updatePlaybackRate(1);
      delete marquee.dataset.ease;
    };
  }, []);

  return null;
}
