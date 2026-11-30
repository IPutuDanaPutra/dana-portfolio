"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { hoverSound } from "./hover-sound";
import { Icon } from "./icon";
import { useFollow } from "./use-follow";

const GLASS_CLASS = "cursor-glass rounded-full";

// Same glass as the roles tooltip: the kit chunk is shared, loaded on the first mouse move.
const GlassCard = dynamic(() => import("./liquid-glass/glass-card"), {
  ssr: false,
  loading: () => <div className={`${GLASS_CLASS} glass-css`} />,
});

const OFFSET_X = 16; // px right of the pointer
const OFFSET_Y = 20; // px below the pointer

/** Glass pill that trails the mouse over links carrying data-cursor-text. The native cursor stays. */
export function CursorLabel() {
  const pill = useRef<HTMLDivElement>(null);
  const pointer = useFollow(pill, OFFSET_X, OFFSET_Y);
  const [text, setText] = useState(""); // kept after leaving, so the label does not blank while fading
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const isOpen = useRef(false);
  const current = useRef<Element | null>(null);

  useEffect(() => {
    const link = (t: EventTarget | null) =>
      t instanceof Element ? t.closest<HTMLElement>("[data-cursor-text]") : null;
    const show = (on: boolean) => {
      isOpen.current = on;
      setOpen(on);
    };
    const over = (e: PointerEvent) => {
      const el = e.pointerType === "mouse" ? link(e.target) : null;
      if (!el) return;
      if (el !== current.current) hoverSound();
      current.current = el;
      setText(el.dataset.cursorText ?? "");
      // Appear at the pointer; moving between links keeps gliding instead of re-appearing.
      if (!isOpen.current) pointer.snap(e.clientX, e.clientY);
      show(true);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && isOpen.current) pointer.move(e.clientX, e.clientY);
    };
    const out = (e: PointerEvent) => {
      if (link(e.target) && !link(e.relatedTarget)) {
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
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      removeEventListener("pointermove", warm);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pointer's methods only read refs
  }, []);

  const content = (
    <>
      <Icon name="arrow-up-right" />
      <span>{text}</span>
    </>
  );

  return (
    <div className="cursor-label" data-open={open} ref={pill} aria-hidden="true">
      {armed ? (
        <GlassCard className={GLASS_CLASS}>{content}</GlassCard>
      ) : (
        <div className={`${GLASS_CLASS} glass-css`}>{content}</div>
      )}
    </div>
  );
}
