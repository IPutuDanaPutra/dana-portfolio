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

const skip = (element: Element) => element.hasAttribute("data-glass");

/** Paints the page (viewport plus margin) now. */
export function paintPage(onStale: () => void): PagePicture {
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
        skip,
        onStale,
      });
    } finally {
      painting = false;
    }
  }
  performance.measure("glass-paint", { start: started, end: performance.now() });
  stale = false;
  picture = { canvas, scale, version: ++version, docX: scrollX - MARGIN, docY: scrollY - MARGIN };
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
  picture = null;
  stale = true;
}
