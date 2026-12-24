// The optics of the Liquid Glass (after Glisse, MIT, see LICENSE): light through a bezel of glass, refractive index
// 1.5, drawn once per size as a displacement map. The browser's compositor then bends the live page through it
// (`backdrop-filter: url(#…)`), so nothing runs on the main thread while the page scrolls.
const STRENGTH = 3; // reach of the bend, in multiples of the depth
const DEPTH = 0.42; // of the shorter side
const MAX_DEPTH = 36; // px
const BAND = 0.65; // the part of the depth that bends
const STEPS = 256;

const bezel = (t: number) => {
  const surface = (1 - (1 - t) ** 4) ** 0.25;
  const incident = Math.atan((1 - t) ** 3 / surface ** 3);
  return Math.tan(incident - Math.asin(Math.sin(incident) / 1.5)) * (0.6 + surface);
};
const PROFILE = Array.from({ length: STEPS }, (_, i) => bezel(Math.max(0.004, i / (STEPS - 1))));
const PEAK = Math.max(...PROFILE);

export type Lens = { map: string; reach: number };
const made = new Map<string, Lens>();

/** The lens of a rounded rectangle (css px). Red bends along x and green along y; 128 is no bend. */
export function lensOf(width: number, height: number, radius: number): Lens | null {
  const r = Math.min(radius, width / 2, height / 2);
  const key = `${width}x${height}x${r}`;
  const known = made.get(key);
  if (known) return known;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  // kept in memory: on the graphics card, reading the map back below stopped the page for half a second (Iris Plus)
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context || !width || !height) return null;
  const depth = Math.min(DEPTH * Math.min(width, height), MAX_DEPTH);
  const band = depth * BAND;
  const image = context.createImageData(width, height);
  for (let i = 0, y = 0; y < height; y++)
    for (let x = 0; x < width; x++, i += 4) {
      const px = x + 0.5 - width / 2;
      const py = y + 0.5 - height / 2;
      const qx = Math.abs(px) - width / 2 + r;
      const qy = Math.abs(py) - height / 2 + r;
      const corner = qx > 0 && qy > 0;
      const inside = r - (corner ? Math.hypot(qx, qy) : Math.max(qx, qy)); // distance in from the rim
      const t = Math.max(0, inside) / band;
      const pull = t < 1 ? (PROFILE[Math.round(t * (STEPS - 1))] ?? 0) / PEAK : 0;
      const length = Math.hypot(qx, qy) || 1;
      const nx = corner ? qx / length : qx > qy ? 1 : 0;
      const ny = corner ? qy / length : qx > qy ? 0 : 1;
      image.data[i] = Math.round(128 - 127 * pull * nx * Math.sign(px));
      image.data[i + 1] = Math.round(128 - 127 * pull * ny * Math.sign(py));
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  context.putImageData(image, 0, 0);
  const lens = { map: canvas.toDataURL(), reach: STRENGTH * depth };
  made.set(key, lens);
  return lens;
}

/** Only Chromium can bend what is behind an element; Safari and Firefox keep the frosted plate. */
export const bends = () =>
  "userAgentData" in navigator && !matchMedia("(prefers-reduced-transparency: reduce)").matches;
