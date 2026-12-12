"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { CaptionText } from "./caption-text";
import { refreshGlass } from "./glass/redraw";
import { hoverSound } from "./hover-sound";
import { useFollow } from "./use-follow";
import { useGlassArmed } from "./use-glass-armed";
import { speaking } from "@/lib/content";

const GLASS_CLASS = "poster-glass rounded-[calc(var(--spacing)*5)]";

// Same glass as the pill and the roles tooltip: the chunk is shared, loaded on the first mouse move.
const Glass = dynamic(() => import("./glass/glass").then((m) => m.Glass), {
  ssr: false,
  loading: () => <div className={`${GLASS_CLASS} glass-css`} />,
});

const OFFSET_X = 16; // px right of the pointer
const OFFSET_Y = 20; // px below the pointer
const TOUCH_MS = 2800; // a tap's caption stays this long

/** The caption of the poster under the pointer, on a Liquid Glass card that trails the
 *  mouse (shown at the touch point for a moment on touch). The text is also in the page, as each
 *  poster's figcaption, so this card is decoration. */
export function PosterCaption() {
  const card = useRef<HTMLDivElement>(null);
  const pointer = useFollow(card, OFFSET_X, OFFSET_Y);
  const [slug, setSlug] = useState(""); // kept after leaving, so the text does not blank while fading
  const [open, setOpen] = useState(false);
  const [armed] = useGlassArmed();
  const [near, setNear] = useState(false); // the strip is within a screen of the viewport (mouse users only)
  const isOpen = useRef(false);
  const current = useRef<Element | null>(null);
  const stripAt = useRef(Infinity); // where the strip stood when the glass last read it

  // While the strip is near, the card stays "visible" (at opacity 0) so its glass keeps up with the page
  // picture in idle time: a hover then only takes the strip's part of the picture (a sixth of it at 2x)
  // instead of re-uploading all of it, which froze the strip for about 0.3 s at the first hover after
  // a scroll. Far from the strip, or without a mouse, it stays hidden and costs nothing.
  useEffect(() => {
    const strip = document.querySelector(".marquee");
    if (!strip || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const watch = new IntersectionObserver(([entry]) => setNear(!!entry?.isIntersecting), {
      rootMargin: "50% 0px",
    });
    watch.observe(strip);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !armed) return;
    const strip = document.querySelector(".marquee");
    const frame = requestAnimationFrame(() => refreshGlass(strip));
    return () => cancelAnimationFrame(frame);
  }, [near, armed]);

  useEffect(() => {
    let timer = 0;
    const poster = (t: EventTarget | null) =>
      t instanceof Element ? t.closest<HTMLElement>("[data-poster]") : null;
    const show = (on: boolean) => {
      isOpen.current = on;
      setOpen(on);
    };
    const over = (e: PointerEvent) => {
      const el = poster(e.target);
      if (!el) return;
      if (el !== current.current && e.pointerType === "mouse") hoverSound();
      current.current = el;
      setSlug(el.dataset.poster ?? "");
      if (!isOpen.current) {
        // The strip is slowing to a stop under the pointer: the glass reads where its posters are now.
        // Not again while it stands where it was last read (each read re-uploads the picture to the GPU).
        const strip = el.closest(".marquee");
        const track = strip?.querySelector(".marquee-track");
        const at = track ? new DOMMatrix(getComputedStyle(track).transform).m41 : 0;
        if (Math.abs(at - stripAt.current) > 0.5) {
          stripAt.current = at;
          refreshGlass(strip ?? null);
        }
        pointer.snap(e.clientX, e.clientY);
      }
      show(true);
      clearTimeout(timer);
      if (e.pointerType !== "mouse") timer = window.setTimeout(() => show(false), TOUCH_MS);
    };
    const move = (e: PointerEvent) => {
      if (isOpen.current && poster(e.target)) pointer.move(e.clientX, e.clientY);
    };
    const out = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (poster(e.target) && !poster(e.relatedTarget)) {
        current.current = null;
        show(false);
      }
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pointer's methods only read refs
  }, []);

  const poster = speaking.find((p) => p.slug === slug) ?? speaking[0];
  const content = poster && (
    <p className="poster-cap-text">
      <CaptionText caption={poster.caption} visual />
    </p>
  );

  return (
    <div className="poster-caption" data-open={open} data-near={near} ref={card} aria-hidden="true">
      {armed ? (
        <Glass className={GLASS_CLASS}>{content}</Glass>
      ) : (
        <div className={`${GLASS_CLASS} glass-css`}>{content}</div>
      )}
    </div>
  );
}
