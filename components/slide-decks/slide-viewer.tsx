"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Glyph } from "../case-study/glyph";
import { Plate } from "../glass-plate";
import { refreshGlass } from "../glass/redraw";
import { useGlassArmed } from "../use-glass-armed";
import { slideImage, slideThumb, type SlideDeck } from "@/lib/slide-decks";

const SWIPE = 40; // px of horizontal travel that counts as a swipe

/** One deck, one slide at a time: the stage (16:9, the slide is never cropped) with two glass arrows over it,
 *  a counter and progress line, Full screen and Copy link, and a strip of thumbnails. It works with the
 *  arrow keys (while focus is inside it), a swipe, the arrows and the thumbnails; `?slide=N` opens that slide
 *  and follows the visitor. The server renders the slide the URL names, so there is no jump on load. */
export function SlideViewer({ deck, initial }: { deck: SlideDeck; initial: number }) {
  const total = deck.alts.length;
  const [n, setN] = useState(initial);
  const [copied, setCopied] = useState(false);
  const [full, setFull] = useState(false);
  // Full screen is the stage's own: not on browsers without the API (iPhone Safari), which the server cannot know
  const canFull = useSyncExternalStore(
    () => () => {},
    () => Boolean(document.fullscreenEnabled),
    () => true,
  );
  const [armed, arm] = useGlassArmed();
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const first = useRef(true);

  const go = (to: number) => {
    const next = Math.min(total, Math.max(1, to));
    if (next === n) return;
    setN(next);
    const url = new URL(location.href);
    url.searchParams.set("slide", String(next));
    history.replaceState(null, "", url);
  };

  // The next slide is fetched ahead (only that one); the thumbnail of the current slide is kept in view
  // (the strip scrolls, never the page).
  useEffect(() => {
    if (n < total) new Image().src = slideImage(deck, n + 1);
    const el = strip.current;
    const thumb = el?.children[n - 1] as HTMLElement | undefined;
    if (el && thumb) {
      const smooth = !first.current && !matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: thumb.offsetLeft - (el.clientWidth - thumb.offsetWidth) / 2,
        behavior: smooth ? "smooth" : "auto",
      });
    }
    first.current = false;
  }, [n, total, deck]);

  // The glass arrows read a picture of the page, which changes shape with the stage, so it is painted again once it settled.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onChange = () => {
      setFull(document.fullscreenElement === stage.current);
      clearTimeout(timer);
      timer = setTimeout(() => refreshGlass(stage.current), 250);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("fullscreenchange", onChange);
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; // Alt+Left is the browser's Back
    const to =
      e.key === "ArrowRight"
        ? n + 1
        : e.key === "ArrowLeft"
          ? n - 1
          : e.key === "Home"
            ? 1
            : e.key === "End"
              ? total
              : null;
    if (to === null) return;
    e.preventDefault();
    go(to);
  };

  const onTouchEnd = (e: TouchEvent) => {
    const from = swipeFrom.current;
    swipeFrom.current = null;
    if (from === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? from) - from;
    if (Math.abs(dx) > SWIPE) go(n + (dx < 0 ? 1 : -1));
  };

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.current?.requestFullscreen?.();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}?slide=${n}`);
      setCopied(true);
    } catch {
      /* no clipboard permission: the address bar already holds the link */
    }
  };

  return (
    <div
      className="deck-viewer"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${deck.title}, slides`}
      onKeyDown={onKeyDown}
    >
      <div
        className="deck-stage"
        ref={stage}
        onTouchStart={(e) => (swipeFrom.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={onTouchEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- 1600x900 WebP, the slide itself */}
        <img
          src={slideImage(deck, n)}
          alt={deck.alts[n - 1]}
          width={1600}
          height={900}
          decoding="async"
          fetchPriority="high"
          onLoad={() => refreshGlass(stage.current)}
        />
        {(["prev", "next"] as const).map((dir) => {
          const disabled = dir === "prev" ? n === 1 : n === total;
          return (
            // data-glass keeps the arrow out of the picture the glass reads (its own icon would smear in the rim)
            <div className="deck-nav" data-dir={dir} data-glass="" key={dir}>
              <Plate armed={armed} />
              <button
                type="button"
                aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
                aria-disabled={disabled}
                onClick={() => go(dir === "prev" ? n - 1 : n + 1)}
                onFocus={arm}
              >
                <Glyph name={dir === "prev" ? "arrow-left" : "arrow-right"} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="deck-bar">
        <p className="deck-count">
          {n} / {total}
        </p>
        <progress className="deck-progress" value={n} max={total} aria-hidden="true" />
        {canFull ? (
          <button type="button" className="deck-tool" onClick={toggleFull}>
            {full ? "Exit full screen" : "Full screen"}
          </button>
        ) : null}
        <button type="button" className="deck-tool" onClick={copyLink}>
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>

      <ul className="deck-thumbs" ref={strip}>
        {deck.alts.map((_, i) => (
          <li key={i}>
            <button
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i + 1 === n ? "true" : undefined}
              onClick={() => go(i + 1)}
              onFocus={arm}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 320px WebP thumbnail */}
              <img
                src={slideThumb(deck, i + 1)}
                alt=""
                width={320}
                height={180}
                loading="lazy"
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>

      <p className="sr-only" aria-live="polite">
        {copied ? "Link copied" : `Slide ${n} of ${total}. ${deck.alts[n - 1]}`}
      </p>
    </div>
  );
}
