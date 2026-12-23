"use client";

import { useEffect, useRef, useState } from "react";
import { CaptionText } from "./caption-text";
import { GlassSurface } from "./glass-surface";
import { useFollow } from "./use-follow";
import { speaking } from "@/lib/content";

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
  const isOpen = useRef(false);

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
      setSlug(el.dataset.poster ?? "");
      if (!isOpen.current) pointer.snap(e.clientX, e.clientY);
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
    <div className="poster-caption" data-open={open} ref={card} aria-hidden="true">
      <GlassSurface className="rounded-[calc(var(--spacing)*5)]" contentClassName="poster-glass">
        {content}
      </GlassSurface>
    </div>
  );
}
