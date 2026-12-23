"use client";

import { useEffect, useId, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { CasePhoto } from "@/lib/case-photo";

const DIR = "/assets/mentoring";
const SIZES = "(max-width: 600px) 116px, 148px"; // the square polaroids
const IMG = 148; // intrinsic width attribute (the layout is CSS; this only fixes the aspect ratio)
const STEP = 12; // px per arrow key press (48 with Shift)

const set = (file: string, widths: readonly number[], ext: string) =>
  widths.map((w) => `${DIR}/${file}-${w}.${ext} ${w}w`).join(", ");

type Offset = { x: number; y: number };

/** Polaroids lying on the page, each one draggable anywhere inside the board (mouse, touch, pen; focus one
 *  and use the arrows). They have no captions: the alt text describes each photo. Starting places and
 *  tilts are CSS (`data-slot`); the drag only writes `translate` and `z-index` through the DOM (the strict
 *  CSP has no style attribute), at most once per frame, so a move never touches React or the layout. */
export function PolaroidBoard({
  photos,
  label,
  sizes = SIZES,
}: {
  photos: readonly CasePhoto[];
  label: string;
  /** The `sizes` of the pictures, when the polaroids are not the square 148px ones. */
  sizes?: string;
}) {
  const hintId = useId();
  const board = useRef<HTMLDivElement>(null);
  const offsets = useRef(new Map<HTMLElement, Offset>());
  const front = useRef(photos.length);
  const drag = useRef<{
    card: HTMLElement;
    x: number;
    y: number;
    from: Offset;
    next: Offset;
    frame: number;
  } | null>(null);

  const get = (card: HTMLElement) => offsets.current.get(card) ?? { x: 0, y: 0 };

  /** Keeps the card inside the board: its layout box (unaffected by transforms) plus the offset. */
  const clamp = (card: HTMLElement, at: Offset): Offset => {
    const room = board.current;
    if (!room) return at;
    return {
      x: Math.min(
        room.clientWidth - card.offsetLeft - card.offsetWidth,
        Math.max(-card.offsetLeft, at.x),
      ),
      y: Math.min(
        room.clientHeight - card.offsetTop - card.offsetHeight,
        Math.max(-card.offsetTop, at.y),
      ),
    };
  };

  const place = (card: HTMLElement, at: Offset) => {
    offsets.current.set(card, at);
    card.style.translate = `${at.x}px ${at.y}px`;
  };

  const raise = (card: HTMLElement) => {
    card.style.zIndex = String(++front.current);
  };

  // The board's size changes with the window: cards that would now hang outside slide back in.
  useEffect(() => {
    const room = board.current;
    if (!room) return;
    const observer = new ResizeObserver(() => {
      for (const [card, at] of offsets.current) place(card, clamp(card, at));
    });
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const card = (e.target as Element).closest<HTMLElement>(".polaroid");
    if (!card) return;
    drag.current = {
      card,
      x: e.clientX,
      y: e.clientY,
      from: get(card),
      next: get(card),
      frame: 0,
    };
    card.dataset.dragging = "";
    raise(card);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g) return;
    g.next = clamp(g.card, { x: g.from.x + e.clientX - g.x, y: g.from.y + e.clientY - g.y });
    if (!g.frame)
      g.frame = requestAnimationFrame(() => {
        g.frame = 0;
        place(g.card, g.next);
      });
  };

  const release = () => {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    cancelAnimationFrame(g.frame);
    place(g.card, g.next);
    delete g.card.dataset.dragging;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const d = e.shiftKey ? STEP * 4 : STEP;
    const move: Record<string, Offset> = {
      ArrowLeft: { x: -d, y: 0 },
      ArrowRight: { x: d, y: 0 },
      ArrowUp: { x: 0, y: -d },
      ArrowDown: { x: 0, y: d },
    };
    const by = move[e.key];
    if (!by) return;
    e.preventDefault();
    const at = get(card);
    place(card, clamp(card, { x: at.x + by.x, y: at.y + by.y }));
  };

  return (
    <div
      className="cs-board"
      ref={board}
      role="group"
      aria-label={label}
      aria-describedby={hintId}
      data-count={photos.length}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    >
      {photos.map((photo, i) => (
        <figure
          className="polaroid"
          key={photo.file}
          data-slot={i}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onFocus={(e) => raise(e.currentTarget)}
        >
          <picture>
            <source
              type="image/avif"
              srcSet={set(photo.file, photo.widths, "avif")}
              sizes={sizes}
            />
            <img
              src={`${DIR}/${photo.file}-${photo.widths[1]}.webp`}
              srcSet={set(photo.file, photo.widths, "webp")}
              sizes={sizes}
              alt={photo.alt}
              width={IMG}
              height={Math.round(IMG * (photo.ratio ?? 1))}
              draggable={false}
              // The first two are on every phone's first screen; none of them is the LCP (the lede is), so they
              // load at low priority and the rest only when near: measured -0.5 s of mobile LCP on both case studies.
              loading={i < 2 ? "eager" : "lazy"}
              fetchPriority="low"
              decoding="async"
            />
          </picture>
        </figure>
      ))}
      <p className="sr-only" id={hintId}>
        Drag a photo to move it, or focus it and use the arrow keys.
      </p>
    </div>
  );
}
