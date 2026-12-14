"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { registerGlass } from "./manager";

/** Liquid Glass: bends, frosts and lights the page behind it (WebGL2, the same look in every
 *  browser and in every piece: the clear glass). Plain CSS glass until the first draw and without WebGL2.
 *  The element takes its shape from the border radius in `className`; a moving glass is redrawn with
 *  `redrawGlass`. */
export function Glass({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!host.current || !canvas.current) return;
    return registerGlass(host.current, canvas.current) ?? undefined;
  }, []);

  return (
    <div ref={host} className={`glass ${className}`} data-glass {...rest}>
      <canvas ref={canvas} className="glass-canvas" aria-hidden="true" />
      {children}
    </div>
  );
}
