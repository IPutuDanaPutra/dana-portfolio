"use client";

import { useEffect, useRef, useState } from "react";
import { onPageCovered, pageIsCovered } from "@/components/over-page";
import { later } from "@/components/warm-images";
import type { CatMessage } from "./cat.worker";

const WIDTH = 234; // of the scene, in percent of the portrait's width (cat.ts)
const HEIGHT = 201;
const ABOVE = 90;
const SLEEP = 45_000; // ms without a movement of the visitor; long enough for a peep or two while somebody reads

/** The party hat on the corner of the portrait's frame at New Year, and the cat behind it (lib/season.ts). It peeps out
 *  now and then, watches a mouse that comes near, and fixes the hat when that is pressed or pulled. Drawn by a worker
 *  once the page has loaded; a browser that cannot draw in a worker shows neither. */
export function PartyCat() {
  const holder = useRef<HTMLSpanElement>(null);
  const hat = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const span = holder.current;
    const button = hat.current;
    if (!span || !button || !("OffscreenCanvas" in window)) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const cleanup = new AbortController();
    const { signal } = cleanup;

    const start = () =>
      later(() => {
        if (signal.aborted) return;
        const canvas = document.createElement("canvas");
        const resolution = Math.min(3, Math.max(1.8, 1.22 * devicePixelRatio));
        canvas.width = Math.round(resolution * WIDTH);
        canvas.height = Math.round(resolution * HEIGHT);
        span.prepend(canvas);
        const worker = new Worker(new URL("./cat.worker.ts", import.meta.url));
        const send = (message: CatMessage, transfer: Transferable[] = []) =>
          worker.postMessage(message, transfer);
        worker.onmessage = () => setReady(true);

        let run = true;
        let awake = true;
        let asleep = 0;
        const mood = () =>
          send({
            do: "mood",
            run: run && !document.hidden,
            awake,
            covered: pageIsCovered(),
            still: reduce.matches,
          });
        const stir = () => {
          clearTimeout(asleep);
          asleep = window.setTimeout(() => {
            awake = false;
            mood();
          }, SLEEP);
          if (awake) return;
          awake = true;
          mood();
        };
        mood();
        const offscreen = canvas.transferControlToOffscreen();
        send({ do: "start", canvas: offscreen }, [offscreen]);

        // the mouse near the portrait, in the scene's units; the cat is told when it goes as well
        let mouse: PointerEvent | undefined;
        let watching = false;
        let frame = 0;
        const forget = () => {
          mouse = undefined;
          if (watching) send({ do: "look" });
          watching = false;
        };
        const look = () => {
          frame = 0;
          if (!mouse || !run) return;
          const box = canvas.getBoundingClientRect();
          const unit = box.width / WIDTH;
          const at = {
            x: (mouse.clientX - box.left) / unit,
            y: (mouse.clientY - box.top) / unit - ABOVE,
          };
          if (Math.hypot(at.x - 106, at.y - 21) > 160) return forget();
          watching = true;
          send({ do: "look", at });
        };
        const passive = { signal, passive: true };
        addEventListener(
          "pointermove",
          (e) => {
            stir();
            if (e.pointerType !== "mouse" || e.buttons) return;
            mouse = e;
            frame ||= requestAnimationFrame(look);
          },
          passive,
        );
        for (const type of ["blur", "scroll", "resize", "pointerdown"])
          addEventListener(type, forget, passive);
        document.documentElement.addEventListener("pointerleave", forget, passive);
        for (const type of ["scroll", "pointerdown", "keydown"])
          addEventListener(type, stir, passive);

        // the hat
        let grip: { id: number; x: number; y: number } | undefined;
        button.addEventListener(
          "pointerenter",
          (e) => {
            if (e.pointerType === "mouse") send({ do: "hover", on: true });
          },
          passive,
        );
        button.addEventListener("pointerleave", () => send({ do: "hover", on: false }), passive);
        button.addEventListener(
          "pointerdown",
          (e) => {
            if (!e.isPrimary || e.button !== 0) return;
            button.setPointerCapture(e.pointerId);
            grip = { id: e.pointerId, x: e.clientX, y: e.clientY };
            send({ do: "grab" });
          },
          passive,
        );
        button.addEventListener(
          "pointermove",
          (e) => {
            if (grip?.id === e.pointerId)
              return send({ do: "pull", dx: e.clientX - grip.x, dy: e.clientY - grip.y });
            if (e.pointerType !== "mouse") return;
            const box = button.getBoundingClientRect();
            send({ do: "lean", degrees: (0.5 - (e.clientX - box.left) / box.width) * 9 });
          },
          passive,
        );
        const letGo = () => {
          grip = undefined;
          // the click that follows a release comes first: the scene takes over from the pull
          requestAnimationFrame(() => {
            if (!grip) send({ do: "letGo" });
          });
        };
        button.addEventListener("pointercancel", letGo, passive);
        button.addEventListener("lostpointercapture", letGo, passive);
        button.addEventListener("click", () => send({ do: "play" }), { signal });

        const view = new IntersectionObserver(([entry]) => {
          run = entry?.isIntersecting ?? false;
          mood();
        });
        view.observe(canvas);
        document.addEventListener("visibilitychange", mood, { signal });
        onPageCovered(mood, signal);
        reduce.addEventListener("change", mood, { signal });
        stir();
        signal.addEventListener("abort", () => {
          clearTimeout(asleep);
          cancelAnimationFrame(frame);
          view.disconnect();
          worker.terminate();
          canvas.remove();
        });
      });
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true, signal });
    return () => cleanup.abort();
  }, []);

  return (
    <span className="party-cat" ref={holder} data-ready={ready}>
      <button type="button" ref={hat} aria-label="Let the cat fix the party hat" />
    </span>
  );
}
