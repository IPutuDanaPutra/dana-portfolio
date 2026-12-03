"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { CaptionText } from "./caption-text";
import { refreshGlass } from "./glass/redraw";
import { hoverSound } from "./hover-sound";
import { useFollow } from "./use-follow";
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

/** The caption and meta line of the poster under the pointer, on a Liquid Glass card that trails the
 *  mouse (shown at the touch point for a moment on touch). The text is also in the page, as each
 *  poster's figcaption, so this card is decoration. */
export function PosterCaption() {
  const card = useRef<HTMLDivElement>(null);
  const pointer = useFollow(card, OFFSET_X, OFFSET_Y);
  const [slug, setSlug] = useState(""); // kept after leaving, so the text does not blank while fading
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const isOpen = useRef(false);
  const current = useRef<Element | null>(null);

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
        // The strip is paused under the pointer now: the glass reads where its posters are.
        refreshGlass(el.closest(".marquee"));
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
    const warm = (e: PointerEvent) => e.pointerType === "mouse" && setArmed(true);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    addEventListener("pointermove", warm, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      removeEventListener("pointermove", warm);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pointer's methods only read refs
  }, []);

  const poster = speaking.find((p) => p.slug === slug) ?? speaking[0];
  const content = poster && (
    <>
      <p className="poster-cap-text">
        <CaptionText caption={poster.caption} visual />
      </p>
      <p className="poster-cap-meta">{poster.meta}</p>
    </>
  );

  return (
    <div className="poster-caption" data-open={open} ref={card} aria-hidden="true">
      {armed ? (
        <Glass className={GLASS_CLASS}>{content}</Glass>
      ) : (
        <div className={`${GLASS_CLASS} glass-css`}>{content}</div>
      )}
    </div>
  );
}
