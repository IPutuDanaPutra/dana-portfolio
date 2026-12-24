"use client";

import { useEffect } from "react";

export const later = (run: () => void) =>
  "requestIdleCallback" in window
    ? requestIdleCallback(run, { timeout: 1500 })
    : setTimeout(run, 200);

/** Once the page has loaded, fetches and decodes its remaining lazy pictures in idle time, nearest first and one at a
 *  time, so no scroll in either direction meets a picture that is still loading. On a touch screen it waits for the
 *  first scroll (the data may be paid for), and with data saver on it does nothing. */
export function WarmImages() {
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    let live = true;
    const warm = async () => {
      const images = [...document.querySelectorAll<HTMLImageElement>("main img")];
      for (const img of images) {
        img.fetchPriority = "low";
        img.loading = "eager";
      }
      for (const img of images) {
        if (!live) return;
        await img.decode().catch(() => {});
        await new Promise<void>((next) => later(next));
      }
    };
    const start = () => later(() => void warm());
    const sign = matchMedia("(pointer: coarse)").matches ? "scroll" : "load";
    if (sign === "load" && document.readyState === "complete") start();
    else addEventListener(sign, start, { once: true, passive: true });
    return () => {
      live = false;
      removeEventListener(sign, start);
    };
  }, []);
  return null;
}
