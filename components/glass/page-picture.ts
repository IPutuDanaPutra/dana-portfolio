import { drawDom } from "./dom-snapshot";
import type { PageTexture } from "./renderer";

/** A picture of the page around the viewport, painted once and read by every glass. At one pixel to
 *  a css px (it is blurred anyway), so painting is cheap and the texture small. */
export type PagePicture = PageTexture & {
  /** Document coordinates of the picture's top left. */
  docX: number;
  docY: number;
};

/** Extra page painted beyond each viewport edge, so scrolling a little needs no repaint. */
export const MARGIN = 240;
const LIMIT = 4096;

let picture: PagePicture | null = null;
let stale = true;
let version = 0;
let painting = false;
let pending = 0;

const isGlass = (element: Element) => element.hasAttribute("data-glass");
const isPicture = (element: Element) =>
  element instanceof HTMLImageElement || element instanceof SVGSVGElement;
const later = (fn: () => void) =>
  "requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 300 }) : setTimeout(fn, 30);

/**
 * Paints the page (viewport plus margin) now, without its images and icons: the first time each is
 * drawn costs about ten milliseconds, 240 of 300 for this page, so they follow in idle time, one by
 * one, and `onMore` is called when they are in (the picture is then a new version).
 */
export function paintPage(onStale: () => void, onMore?: () => void): PagePicture {
  const started = performance.now();
  const canvas = picture?.canvas ?? document.createElement("canvas");
  const width = document.documentElement.clientWidth + 2 * MARGIN;
  const height = innerHeight + 2 * MARGIN;
  // Painted at the screen's own density (up to 2) so text has the weight it has on the page, as far as
  // the texture size limit allows.
  let scale = Math.min(devicePixelRatio || 1, 2);
  while (scale > 1 && Math.max(width, height) * scale > LIMIT) scale -= 0.5;
  const pixelsWide = Math.min(Math.round(width * scale), LIMIT);
  const pixelsHigh = Math.min(Math.round(height * scale), LIMIT);
  if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
    canvas.width = pixelsWide;
    canvas.height = pixelsHigh;
  }
  const ctx = canvas.getContext("2d", { alpha: false });
  if (ctx) {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
    painting = true;
    try {
      drawDom(ctx, document.body, {
        origin: { left: -MARGIN, top: -MARGIN },
        region: { left: -MARGIN, top: -MARGIN, right: width - MARGIN, bottom: height - MARGIN },
        skip: (element) => isGlass(element) || isPicture(element),
        onStale,
      });
    } finally {
      painting = false;
    }
    paintPictures(ctx, scale, width, height, onStale, onMore);
  }
  performance.measure("glass-paint", { start: started, end: performance.now() });
  stale = false;
  picture = { canvas, scale, version: ++version, docX: scrollX - MARGIN, docY: scrollY - MARGIN };
  return picture;
}

function paintPictures(
  ctx: CanvasRenderingContext2D,
  scale: number,
  width: number,
  height: number,
  onStale: () => void,
  onMore?: () => void,
) {
  const token = ++pending;
  const region = { left: -MARGIN, top: -MARGIN, right: width - MARGIN, bottom: height - MARGIN };
  const queue = [...document.querySelectorAll("img, svg")].filter((element) => {
    if (isGlass(element) || element.closest("[data-glass]")) return false;
    const rect = element.getBoundingClientRect();
    return (
      rect.width > 1 &&
      rect.right > region.left &&
      rect.left < region.right &&
      rect.bottom > region.top &&
      rect.top < region.bottom
    );
  });
  const step = () => {
    if (token !== pending) return;
    const until = performance.now() + 12;
    while (queue.length && performance.now() < until) {
      const element = queue.shift();
      if (!element) break;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawDom(ctx, element, {
        origin: { left: -MARGIN, top: -MARGIN },
        region,
        skip: isGlass,
        onStale,
      });
    }
    if (queue.length) {
      later(step);
      return;
    }
    if (picture) picture = { ...picture, version: ++version, dirty: undefined };
    onMore?.();
  };
  later(step);
}

/**
 * Paints again just the part of the picture under `box` (a viewport rectangle, css px): for content
 * that moves, like the poster strip, whose glass would otherwise read where its posters were when the
 * picture was made. Images are drawn here too (by now they cost about 2 ms each). Returns the new
 * version of the picture, or null if there is none.
 */
export function paintRegion(
  box: { left: number; top: number; right: number; bottom: number },
  onStale: () => void,
): PagePicture | null {
  if (!picture) return null;
  const ctx = picture.canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;
  const { scale } = picture;
  // The viewport point that lands on the picture's origin, now (it moves when the page scrolls).
  const origin = { left: picture.docX - scrollX, top: picture.docY - scrollY };
  ctx.save();
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.beginPath();
  ctx.rect(
    box.left - origin.left,
    box.top - origin.top,
    box.right - box.left,
    box.bottom - box.top,
  );
  ctx.clip();
  ctx.fillStyle = "#fff";
  ctx.fillRect(
    box.left - origin.left,
    box.top - origin.top,
    box.right - box.left,
    box.bottom - box.top,
  );
  drawDom(ctx, document.body, { origin, region: box, skip: isGlass, onStale });
  ctx.restore();
  // What changed since the version before, so a glass that has that one can take just this part.
  const dirty = {
    from: picture.version,
    x: box.left - origin.left,
    y: box.top - origin.top,
    w: box.right - box.left,
    h: box.bottom - box.top,
  };
  picture = { ...picture, version: ++version, dirty };
  return picture;
}

/** The current picture, or null before the first one. */
export const currentPage = () => picture;
export const isStale = () => stale || painting;
export const markStale = () => {
  stale = true;
};

/** Whether the viewport (plus `room` px) still lies inside the painted area. */
export function covers(room = 0) {
  if (!picture) return false;
  const left = scrollX - picture.docX;
  const top = scrollY - picture.docY;
  return (
    left - room >= 0 &&
    top - room >= 0 &&
    left + document.documentElement.clientWidth + room <= picture.canvas.width / picture.scale &&
    top + innerHeight + room <= picture.canvas.height / picture.scale
  );
}

export function dropPage() {
  pending++;
  picture = null;
  stale = true;
}
