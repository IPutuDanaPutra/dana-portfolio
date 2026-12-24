"use client";

import { useEffect, useRef, useState } from "react";
import { later } from "@/components/warm-images";
import type { HatMessage, HatMood } from "./hat.worker";

// half the drawing plane of hat.ts, three times the pixels of the screen (not imported: it would ship the hat twice)
const SIZE = { width: 280, height: 212 };
const SLEEP = 30_000; // ms without a movement of the visitor, like the mailbox's garland

/** The Santa hat on the corner of the portrait's frame while the holiday letter is out (lib/mailbox.ts). It comes once
 *  the page has loaded, stays put while the head turns, and is drawn by a worker (`hat.worker.ts`). Still with reduced
 *  motion; a browser that cannot draw in a worker shows no hat. */
export function SantaHat() {
  const holder = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const span = holder.current;
    if (!span || !("OffscreenCanvas" in window)) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const cleanup = new AbortController();
    const { signal } = cleanup;
    const start = () =>
      later(() => {
        if (signal.aborted) return;
        const canvas = document.createElement("canvas");
        canvas.width = SIZE.width;
        canvas.height = SIZE.height;
        span.append(canvas);
        const worker = new Worker(new URL("./hat.worker.ts", import.meta.url));
        const send = (message: HatMessage, transfer: Transferable[] = []) =>
          worker.postMessage(message, transfer);
        let inView = false;
        let asleep = 0;
        let mood: HatMood = "stop";
        const settle = (calm = false) => {
          const letterOut = document.querySelector("dana-mailbox[data-open]");
          const next =
            !inView || document.hidden || letterOut
              ? "stop"
              : calm || reduce.matches
                ? "calm"
                : "blow";
          if (next !== mood) send({ mood: (mood = next) });
        };
        const stir = () => {
          clearTimeout(asleep);
          asleep = window.setTimeout(() => settle(true), SLEEP);
          settle();
        };
        worker.onmessage = () => setReady(true);
        const offscreen = canvas.transferControlToOffscreen();
        send({ canvas: offscreen, mood }, [offscreen]);
        const watch = new IntersectionObserver(([entry]) => {
          inView = entry?.isIntersecting ?? false;
          stir();
        });
        watch.observe(span);
        for (const event of ["scroll", "pointermove"])
          addEventListener(event, stir, { passive: true, signal });
        for (const event of ["mailbox", "visibilitychange"])
          document.addEventListener(event, stir, { signal });
        reduce.addEventListener("change", stir, { signal });
        signal.addEventListener("abort", () => {
          clearTimeout(asleep);
          watch.disconnect();
          worker.terminate();
          canvas.remove();
        });
      });
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true, signal });
    return () => cleanup.abort();
  }, []);

  return <span className="santa-hat" ref={holder} data-ready={ready} aria-hidden="true" />;
}
