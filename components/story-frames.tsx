"use client";

import { useEffect, useRef, useState } from "react";

const FIRST_MS = 280; // a pointer that only passes over the card changes nothing
const EVERY_MS = 1500; // each picture rests about 0.8 s after its 0.7 s fade

const DIR = "/assets/stories";
const src = (name: string, ext: string) =>
  `${DIR}/${name}-cover-240.${ext} 1x, ${DIR}/${name}-cover-480.${ext} 2x`;

/** The other pictures of a story: while `playing` they fade in over the cover one after another, come back to the
 *  cover and go round again; when it ends the cover returns. They are not in the page until the first hover, and a
 *  picture is only shown once it is decoded, so a slow network never shows an empty card. */
export function StoryFrames({ frames, playing }: { frames: readonly string[]; playing: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [wanted, setWanted] = useState(false);
  // -1 is the cover; the picture before the current one stays under it while it fades in
  const [{ on, under }, setShown] = useState({ on: -1, under: -1 });

  if (playing && !wanted) setWanted(true);
  if (!playing && on !== -1) setShown({ on: -1, under: -1 });

  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let live = true;
    let timer = 0;
    let at = -1;
    const next = async () => {
      const to = at + 1 < frames.length ? at + 1 : -1;
      try {
        if (to >= 0) await box.current?.querySelectorAll("img")[to]?.decode();
      } catch {
        return; // the picture did not load: stay on this one
      }
      if (!live) return;
      setShown({ on: to, under: to < 0 ? -1 : at });
      at = to;
      timer = window.setTimeout(next, EVERY_MS);
    };
    timer = window.setTimeout(next, FIRST_MS);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [playing, frames]);

  if (!wanted) return null;
  return (
    <div className="story-frames" ref={box} aria-hidden="true">
      {frames.map((name, i) => (
        <picture
          key={name}
          className="story-frame"
          data-state={i === on ? "on" : i === under ? "under" : undefined}
        >
          <source type="image/avif" srcSet={src(name, "avif")} />
          <img
            src={`${DIR}/${name}-cover-240.webp`}
            srcSet={src(name, "webp")}
            alt=""
            width={240}
            height={360}
            decoding="async"
          />
        </picture>
      ))}
    </div>
  );
}
