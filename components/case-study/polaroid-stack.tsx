"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { BriPhoto } from "@/lib/bri-case-study";
import { Glyph } from "./glyph";

const DIR = "/assets/mentoring";
const SIZES = "(max-width: 560px) calc(100vw - 72px), 620px";
const PULL = 96; // px a card must be dragged to leave the front
const FLICK = 0.6; // px/ms, a fast flick counts too

const set = (file: string, widths: readonly number[], ext: string) =>
  widths.map((w) => `${DIR}/${file}-${w}.${ext} ${w}w`).join(", ");

/** Polaroids in a stack: drag or flick the front one (or tap it, use the arrows, the buttons) and it
 *  slips to the back. Every photo is in the page's HTML in its own figure with its alt text; only the
 *  front one is reachable for keyboard and screen readers, and the live line announces the change. Card
 *  positions are CSS (`data-depth`); only the drag itself writes a transform, through the DOM. */
export function PolaroidStack({ photos, label }: { photos: readonly BriPhoto[]; label: string }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i)); // photo indexes, front first
  const gesture = useRef<{ x: number; y: number; t: number; card: HTMLElement } | null>(null);
  const moved = useRef(0);

  const next = () => setOrder((o) => [...o.slice(1), ...o.slice(0, 1)]);
  const prev = () => setOrder((o) => [...o.slice(-1), ...o.slice(0, -1)]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const card = (e.target as Element).closest<HTMLElement>('[data-depth="0"]');
    if (!card) return;
    gesture.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, card };
    moved.current = 0;
    card.dataset.dragging = "";
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    moved.current = Math.max(moved.current, Math.hypot(dx, dy));
    g.card.style.translate = `${dx}px ${dy * 0.35}px`;
    g.card.style.rotate = `${dx / 22}deg`;
  };

  const release = (e: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const g = gesture.current;
    if (!g) return;
    gesture.current = null;
    const dx = e.clientX - g.x;
    const fast = Math.abs(dx) / Math.max(1, e.timeStamp - g.t) > FLICK;
    const tap = moved.current < 6;
    g.card.style.translate = "";
    g.card.style.rotate = "";
    delete g.card.dataset.dragging;
    if (!cancelled && (tap || Math.abs(dx) > PULL || (fast && Math.abs(dx) > 24))) next();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else return;
    e.preventDefault();
  };

  const front = photos[order[0] ?? 0];

  return (
    <div className="cs-stack">
      <div
        className="cs-stack-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={(e) => release(e, true)}
      >
        {photos.map((photo, i) => {
          const depth = order.indexOf(i);
          return (
            <figure
              className="polaroid"
              key={photo.file}
              data-depth={depth}
              inert={depth > 0}
              aria-hidden={depth > 0 || undefined}
            >
              <picture>
                <source
                  type="image/avif"
                  srcSet={set(photo.file, photo.widths, "avif")}
                  sizes={SIZES}
                />
                <img
                  src={`${DIR}/${photo.file}-${photo.widths[1]}.webp`}
                  srcSet={set(photo.file, photo.widths, "webp")}
                  sizes={SIZES}
                  alt={photo.alt}
                  width={640}
                  height={480}
                  draggable={false}
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                />
              </picture>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <div className="cs-stack-controls">
        <div className="cs-stack-pill">
          <button type="button" onClick={prev} aria-label="Previous photo">
            <Glyph name="arrow-left" />
          </button>
          <span aria-hidden="true">
            {(front ? photos.indexOf(front) : 0) + 1} / {photos.length}
          </span>
          <button type="button" onClick={next} aria-label="Next photo">
            <Glyph name="arrow-right" />
          </button>
        </div>
        <p className="cs-stack-hint" aria-hidden="true">
          Drag a photo to shuffle
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        Photo {(front ? photos.indexOf(front) : 0) + 1} of {photos.length}: {front?.caption}
      </p>
    </div>
  );
}
