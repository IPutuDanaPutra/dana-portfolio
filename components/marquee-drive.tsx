"use client";

import { useEffect, useRef } from "react";
import { advance, ease } from "@/lib/drift";

const SPEED = 28; // px/s, the strip's cruising speed
const EASE_S = 0.45; // time constant: about 95% stopped (or back up to speed) after three of these
const MAX_STEP_MS = 64; // a hitch must not move the strip or snap the ease in one big step
const TOUCH_HOLD_MS = 2800; // a touch holds the strip while the finger is down and this long after (as the poster caption stays)

/** Drives the drifting strip it sits in (the posters, the testimonials): it drifts at SPEED, slows to a stop under a
 *  mouse pointer, keyboard focus or a touch, and eases back up to speed on leaving. The position is plain state here, written as the track's transform
 *  each frame, so nothing in the browser (a CSS animation's clock, its playback rate, a layer change on
 *  hover) can rewind it to the first poster, which an animation-based version did on the owner's machine
 *  and not in any browser tested here. Without script the CSS animation in globals.css runs (and a CSS
 *  hover pause stops it); with reduced motion this does nothing and the strip is a plain scroll. It only
 *  runs while the strip is on screen and the tab is visible. */
export function MarqueeDrive() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const marquee = mark.current?.closest<HTMLElement>(".marquee");
    const track = marquee?.querySelector<HTMLElement>(".marquee-track");
    const set = track?.querySelector<HTMLElement>(".marquee-set");
    if (!marquee || !track || !set || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    let loop = set.getBoundingClientRect().width;
    // Take over from the CSS animation where it stands now, so the strip does not jump.
    let x = new DOMMatrix(getComputedStyle(track).transform).m41 % loop;
    let rate = 1;
    let last = 0;
    let frame = 0;
    let onScreen = false;
    let held = false;
    let holdTimer = 0;
    // :hover and :focus-within stick after a tap on a touch screen (the strip then never moved again), so hover only
    // counts with a real mouse, and focus only when it came from the keyboard.
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const wantsStop = () =>
      held ||
      !!document.querySelector("dana-mailbox[data-open]") || // a letter from the mailbox is open over the page
      (mouse.matches && marquee.matches(":hover")) ||
      marquee.matches(":focus-visible, :has(:focus-visible)");

    const paint = () => {
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    const step = (now: number) => {
      const dt = Math.min(Math.max(0, now - last), MAX_STEP_MS) / 1000;
      last = now;
      const target = wantsStop() ? 0 : 1;
      rate = ease(rate, target, dt, EASE_S);
      if (target === 0 && rate < 0.002) rate = 0;
      x = advance(x, SPEED, rate, dt, loop);
      paint();
      // idle once stopped; the pointer or focus leaving starts it again
      frame = target === 0 && rate === 0 ? 0 : requestAnimationFrame(step);
    };
    const go = () => {
      if (frame || !onScreen || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    paint();
    marquee.dataset.drive = "";

    const watch = new IntersectionObserver(([entry]) => {
      onScreen = !!entry?.isIntersecting;
      if (onScreen) go();
      else stop();
    });
    watch.observe(marquee);
    const resize = new ResizeObserver(() => {
      const next = set.getBoundingClientRect().width;
      if (next && next !== loop) {
        x *= next / loop; // keep the same poster in view when the posters change size
        loop = next;
        paint();
      }
    });
    resize.observe(set);
    const events = ["pointerenter", "pointerleave", "focusin", "focusout"] as const;
    events.forEach((type) => marquee.addEventListener(type, go));
    const touchDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      clearTimeout(holdTimer);
      held = true;
      go();
    };
    const touchUp = () => {
      clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => {
        held = false;
        go();
      }, TOUCH_HOLD_MS);
    };
    const touchCancel = () => {
      // the browser took the gesture (the page is scrolling): the strip goes on at once
      clearTimeout(holdTimer);
      held = false;
      go();
    };
    marquee.addEventListener("pointerdown", touchDown);
    marquee.addEventListener("pointerup", touchUp);
    marquee.addEventListener("pointercancel", touchCancel);
    document.addEventListener("visibilitychange", go);
    document.addEventListener("mailbox", go);

    return () => {
      stop();
      watch.disconnect();
      resize.disconnect();
      events.forEach((type) => marquee.removeEventListener(type, go));
      clearTimeout(holdTimer);
      marquee.removeEventListener("pointerdown", touchDown);
      marquee.removeEventListener("pointerup", touchUp);
      marquee.removeEventListener("pointercancel", touchCancel);
      document.removeEventListener("visibilitychange", go);
      document.removeEventListener("mailbox", go);
      delete marquee.dataset.drive;
      track.style.transform = "";
    };
  }, []);

  return <span ref={mark} hidden />;
}
