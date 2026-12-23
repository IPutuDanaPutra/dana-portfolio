"use client";

import { useEffect } from "react";

const SIGNS = ["pointermove", "wheel", "scroll", "keydown", "touchstart"] as const;

/** Fetches the page's remaining lazy pictures in an idle moment after the first sign of a visitor, so a fast scroll,
 *  or scrolling up after a reload in the middle of the page, never meets an empty card. The first load is
 *  unchanged, and a visitor who asked to save data keeps the plain lazy loading. */
export function WarmImages() {
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const off = () => SIGNS.forEach((type) => removeEventListener(type, warm));
    const load = () =>
      document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((img) => {
        img.fetchPriority = "low";
        img.loading = "eager";
      });
    const warm = () => {
      off();
      if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 2000 });
      else setTimeout(load, 300);
    };
    SIGNS.forEach((type) => addEventListener(type, warm, { passive: true }));
    return off;
  }, []);
  return null;
}
