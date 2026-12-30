// The cat's head: face, bridge, whisker pads, chin and cheeks on one surface, with the fur painted on it. Turning the head
// turns the surface under a light that stays where it is. The owner's model (Dana-New-Year-2027-Paradev-v8.1, coat.js).

const N = 216; // pixels of the picture of the head
const L = 48; // half its size in the head's own units
const NX = 64;
const NY = 50;
const STRIDE = NX + 1;
const SIZE = STRIDE * (NY + 1);

/** A point of the head, u around it and v from the top down. */
export function point(u: number, v: number): [number, number, number] {
  const h = (v - 0.5) * Math.PI;
  const t = (u - 0.5) * 4.56;
  const S = Math.sin(h);
  const C = Math.cos(h);
  const y = S * (S > 0 ? 36 : 35);
  const x =
    (38.1 + 1.55 * Math.exp(-((S - 0.32) ** 2) / 0.074) - Math.max(0, S - 0.28) * 13.4) *
    C *
    Math.sin(t);
  const z = 34 * C * Math.cos(t);
  const b = Math.abs(x);
  const lump = (X: number, Y: number, w: number, height: number) =>
    Math.exp(-(((b - X) / w) ** 2 + ((y - Y) / height) ** 2));
  const depth =
    z > 0
      ? 2.1 * lump(16, -9, 12, 6) -
        2.2 * lump(16, 1, 9, 6) +
        4.73 * lump(0, 9, 6, 11) +
        8.7 * lump(7.6, 17.9, 11.7, 8.75) +
        7.15 * lump(0, 26, 14.9, 6.91) +
        1.95 * lump(25, 9, 11, 8)
      : 0;
  return [x, y, z + depth];
}

export function createCoat(fur: ImageBitmap) {
  const W = fur.width;
  const H = fur.height;
  const texture = new OffscreenCanvas(W, H).getContext("2d");
  const head = new OffscreenCanvas(N, N);
  const ctx = head.getContext("2d");
  if (!texture || !ctx) throw new Error("no canvas");
  texture.drawImage(fur, 0, 0);
  const colors = new Uint32Array(texture.getImageData(0, 0, W, H).data.buffer);
  const out = ctx.createImageData(N, N);
  const pixels = new Uint32Array(out.data.buffer);
  const depth = new Float32Array(N * N);
  const model = new Float32Array(SIZE * 3);
  const turned = new Float32Array(SIZE * 3);
  const light = new Float32Array(SIZE * 3);
  for (let j = 0; j <= NY; j++)
    for (let i = 0; i <= NX; i++) model.set(point(i / NX, j / NY), 3 * (j * STRIDE + i));

  // The arrays are read with `as number`: every index below is inside them, and a check per pixel would be felt.
  function triangle(i: number, j: number, k: number, U: number, V: number, du: number, dv: number) {
    const x = turned[i] as number;
    const y = turned[i + 1] as number;
    const z = turned[i + 2] as number;
    const X = turned[j] as number;
    const Y = turned[j + 1] as number;
    const p = turned[k] as number;
    const q = turned[k + 1] as number;
    const a = X - x;
    const b = Y - y;
    const c = p - x;
    const d = q - y;
    const det = a * d - b * c;
    if (det <= 0.0001) return;
    const lit = light[i] as number;
    const litU = (light[j] as number) - lit;
    const litV = (light[k] as number) - lit;
    const x0 = Math.max(0, Math.ceil(Math.min(x, X, p)));
    const x1 = Math.min(N - 1, Math.floor(Math.max(x, X, p)));
    const y0 = Math.max(0, Math.ceil(Math.min(y, Y, q)));
    const y1 = Math.min(N - 1, Math.floor(Math.max(y, Y, q)));
    const dx = d / det;
    const dy = -c / det;
    const ex = -b / det;
    const ey = a / det;
    const dz = (turned[j + 2] as number) - z;
    const ez = (turned[k + 2] as number) - z;
    for (let r = y0; r <= y1; r++) {
      let u = (x0 - x) * dx + (r - y) * dy;
      let v = (x0 - x) * ex + (r - y) * ey;
      for (let f = x0; f <= x1; f++, u += dx, v += ex) {
        if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue;
        const id = r * N + f;
        const Z = z + u * dz + v * ez;
        if (Z < (depth[id] as number)) continue;
        depth[id] = Z;
        const sx = U + du * u;
        const sy = V + dv * v;
        const tx = sx | 0;
        const ty = sy | 0;
        const idx = tx + ty * W;
        const fx = sx - tx;
        const fy = sy - ty;
        const m = colors[idx] as number;
        const n = colors[idx + 1] as number;
        const o = colors[idx + W] as number;
        const s = colors[idx + W + 1] as number;
        const gain = lit + litU * u + litV * v;
        const A = gain * (1 - fx) * (1 - fy);
        const B = gain * fx * (1 - fy);
        const C = gain * (1 - fx) * fy;
        const D = gain * fx * fy;
        const red = (m & 255) * A + (n & 255) * B + (o & 255) * C + (s & 255) * D;
        const green =
          ((m >> 8) & 255) * A + ((n >> 8) & 255) * B + ((o >> 8) & 255) * C + ((s >> 8) & 255) * D;
        const blue =
          ((m >> 16) & 255) * A +
          ((n >> 16) & 255) * B +
          ((o >> 16) & 255) * C +
          ((s >> 16) & 255) * D;
        pixels[id] =
          0xff000000 |
          Math.min(255, red) |
          (Math.min(255, green) << 8) |
          (Math.min(255, blue) << 16);
      }
    }
  }

  /** Paints the head turned by yaw (cosine a, sine b), pitch (d, e) and roll. */
  return function paint(
    c: OffscreenCanvasRenderingContext2D,
    a: number,
    b: number,
    d: number,
    e: number,
    roll: number,
  ) {
    pixels.fill(0);
    depth.fill(-99);
    const sn = Math.sin(roll);
    const cs = Math.cos(roll);
    for (let i = 0; i < model.length; i += 3) {
      const x = model[i] as number;
      const y = model[i + 1] as number;
      const z = model[i + 2] as number;
      const Z = z * a - x * b;
      const xx = x * a + z * b;
      const yy = y * d - e * Z;
      // the key light stays above and to the left as the head turns
      light[i] =
        1 +
        (0.049 * (x - xx * cs + yy * sn) +
          0.083 * (y - yy * cs - xx * sn) +
          0.061 * (Z * d + y * e - z)) /
          35;
      turned[i] = ((xx + L) * N) / (2 * L);
      turned[i + 1] = ((yy + L) * N) / (2 * L);
      turned[i + 2] = Z * d + y * e;
    }
    const du = (W - 2) / NX;
    const dv = (H - 2) / NY;
    for (let j = 0; j < NY; j++) {
      for (let i = 0; i < NX; i++) {
        const id = 3 * (j * STRIDE + i);
        const next = id + 3 * STRIDE;
        triangle(id, id + 3, next, du * i, dv * j, du, dv);
        triangle(next + 3, next, id + 3, du * (i + 1), dv * (j + 1), -du, -dv);
      }
    }
    ctx?.putImageData(out, 0, 0);
    c.drawImage(head, -L, -L, L * 2, L * 2);
  };
}
