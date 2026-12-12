"use client";

import { useEffect, useState } from "react";

const SIGNS = ["pointermove", "wheel", "scroll", "keydown", "touchstart"] as const;

/** Whether the glass may load. It does on the first sign of a visitor (a mouse move, scroll, key or touch),
 *  in an idle moment, so its set-up (a WebGL context and shaders, about 0.1 s each) is over before the
 *  first hover rather than landing in the middle of it. Nothing loads before that, so the first load is
 *  unchanged. `arm` forces it (a keyboard focus that needs the glass now). */
export function useGlassArmed() {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const warm = (e: Event) => {
      if (e instanceof PointerEvent && e.pointerType !== "mouse") return;
      SIGNS.forEach((type) => removeEventListener(type, warm));
      const arm = () => setArmed(true);
      if ("requestIdleCallback" in window) requestIdleCallback(arm, { timeout: 1000 });
      else setTimeout(arm, 200);
    };
    SIGNS.forEach((type) => addEventListener(type, warm, { passive: true }));
    return () => SIGNS.forEach((type) => removeEventListener(type, warm));
  }, []);
  return [armed, () => setArmed(true)] as const;
}
