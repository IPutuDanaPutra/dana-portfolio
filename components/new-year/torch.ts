// The hand with the Roman candle: the geometry is one picture that stays as it is, only the light on it and the fuse
// change. Two light maps answer the flash at the mouth (`flare`) and the glow of the sky (`spill`). The owner's design
// (Dana-New-Year-2027-Paradev-v8.1, material.js). It runs in a worker.

export type TorchPictures = Record<"candle" | "spill" | "flare", ImageBitmap>;
type Grain = {
  id: number;
  k: number;
  still: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  split: number;
  spin: number;
};

const TAU = 2 * Math.PI;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const mix32 = (x: number) => {
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
};
const context = (canvas: OffscreenCanvas) => {
  const c = canvas.getContext("2d");
  if (!c) throw new Error("no canvas");
  return c;
};

export function createTorch(
  surface: OffscreenCanvas,
  wick: OffscreenCanvas,
  { candle, spill, flare }: TorchPictures,
) {
  const N = surface.width;
  const c = context(surface);
  const g = context(wick);

  /** A light map in one colour, cut to the shape of the hand. */
  const tinted = (map: ImageBitmap) => {
    const l = context(new OffscreenCanvas(N, N));
    return (color: string) => {
      l.globalCompositeOperation = "source-over";
      l.clearRect(0, 0, N, N);
      l.drawImage(map, 0, 0, N, N);
      l.globalCompositeOperation = "multiply";
      l.fillStyle = color;
      l.fillRect(0, 0, N, N);
      l.globalCompositeOperation = "destination-in";
      l.drawImage(candle, 0, 0, N, N);
      return l.canvas;
    };
  };
  const glowOfSky = tinted(spill);
  const flash = tinted(flare)("#ffaf52");
  let sky: OffscreenCanvas | undefined;
  let tint = "";

  function paintHand(dark: number, power: number, color: string, shine: number) {
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.clearRect(0, 0, N, N);
    c.drawImage(candle, 0, 0, N, N);
    c.globalCompositeOperation = "destination-over";
    c.fillStyle = "#000";
    c.fillRect(0, 0, N, N);
    if (dark > 0) {
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = "#07122c";
      c.globalAlpha = dark * 0.63;
      c.fillRect(0, 0, N, N);
    }
    if (power > 0 || shine > 0) {
      if (color !== tint || !sky) sky = glowOfSky((tint = color));
      c.globalCompositeOperation = "screen";
      c.globalAlpha = clamp(0.75 * shine);
      c.drawImage(sky, 0, 0);
    }
    if (power > 0) {
      c.globalCompositeOperation = "screen";
      c.globalAlpha = clamp(power);
      c.drawImage(flash, 0, 0);
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = "destination-in";
    c.drawImage(candle, 0, 0, N, N);
  }

  const halos = new Map<string, OffscreenCanvas>();
  function halo(x: number, y: number, r: number, color: string, alpha: number) {
    if (alpha < 0.003) return;
    let sprite = halos.get(color);
    if (!sprite) {
      const s = context(new OffscreenCanvas(100, 100));
      const glow = s.createRadialGradient(50, 50, 0, 50, 50, 50);
      glow.addColorStop(0, color);
      glow.addColorStop(0.29, `${color}99`);
      glow.addColorStop(1, `${color}00`);
      s.fillStyle = glow;
      s.fillRect(0, 0, 100, 100);
      sprite = s.canvas;
      halos.set(color, sprite);
    }
    g.globalAlpha = clamp(alpha);
    g.drawImage(sprite, x - r, y - r, 2 * r, 2 * r);
  }
  function line(
    x: number,
    y: number,
    X: number,
    Y: number,
    w: number,
    color: string,
    opacity: number,
  ) {
    g.globalAlpha = clamp(opacity);
    g.lineWidth = w;
    g.strokeStyle = color;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.stroke();
  }

  // Each spark has a ballistic path fixed at its birth: drag slows the hot grains, then gravity takes over as they cool.
  const grains: Grain[] = [];
  function paintFuse({
    t,
    left,
    heat: level,
    still,
    aiming,
    width,
    glow,
  }: {
    t: number;
    /** 1 when the fuse has burned into the tube */
    left: number;
    heat: number;
    still: boolean;
    aiming: boolean;
    width: number;
    /** 0 is an ember, 1 throws sparks */
    glow: number;
  }) {
    const scale = wick.width / (width * 1.08);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, wick.width, wick.height);
    g.setTransform(scale, 0, 0, scale, wick.width * 0.5, wick.height * 0.5);
    const k = Math.min(1.62, Math.max(0.76, width / 213));
    const u = 1 - left;
    g.translate(0, width * 0.08);
    const ex = (-7 + 0.72 * Math.sin(t * 2.85)) * k;
    const ey = -19 * k;
    const dx = -13.8 * k;
    const dy = -7.1 * k;
    const x = u * (2 * (1 - u) * dx + u * ex);
    const y = u * (2 * (1 - u) * dy + u * ey);
    g.lineCap = "round";
    g.globalAlpha = 1;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(dx * u, dy * u, x, y);
    for (const [color, w, dash] of [
      ["#251713", 3.05, []],
      ["#b9773a", 2.28, []],
      ["#ffdd94", 1.48, [0.88 * k, 1.45 * k]],
    ] as const) {
      g.setLineDash([...dash]);
      g.strokeStyle = color;
      g.lineWidth = w * k;
      g.stroke();
    }
    g.setLineDash([]);
    const surge = (0.5 + 0.5 * Math.sin(7 * t + 0.82 * Math.sin(3.57 * t))) ** 6;
    const beat =
      0.46 + 0.23 * Math.sin(27 * t) + 0.17 * Math.sin(45.6 * t) + 0.12 * Math.cos(61 * t);
    const heat = level + 0.22 * surge + (aiming ? 0.16 : 0);
    const size = Math.min(1.55, 0.58 + width / 520) * (0.42 + 0.58 * glow);
    halo(0, 0, k * (8 + 10 * heat) * (0.4 + 0.6 * glow), "#ff8e15", 0.28 + 0.24 * heat);
    halo(x, y, size * (19 + 6 * beat + 11 * heat), "#ffab26", 0.64 + 0.19 * heat);
    halo(x, y, size * (10 + beat * 4), "#ff8c00", 0.97);
    const base = still ? 46 : 86;
    for (let i = 0; i < base + 27; i++) {
      const period = 0.115 + 0.278 * mix32(i + 83);
      const clock = t / period + mix32(i + 271);
      const id = Math.floor(clock);
      const p = clock - id;
      const age = p * period;
      const boost = (i < base ? 1 : clamp(heat * 2.4 - (i - base) * 0.046)) * clamp(glow * 120 - i);
      if (!boost) continue;
      let a = grains[i];
      if (!a || a.id !== id || Math.abs(a.k - k) > 0.01 || a.still !== still) {
        const seed = (i + 1) * 1787 + id * 71;
        const angle = TAU * mix32(seed);
        const z = mix32(seed + 1);
        const speed = size * (85 + z * z * 208) * (1 + 0.45 * heat);
        a = grains[i] = {
          id,
          k,
          still,
          x,
          y,
          z,
          vx: speed * Math.sin(angle),
          vy: speed * (Math.cos(angle) - 0.14),
          split: 0.33 + 0.38 * mix32(seed + 2),
          spin: mix32(seed + 3) * TAU,
        };
      }
      const d = (1 - Math.exp(-3.1 * age)) / 3.1;
      const before = Math.max(0, age - 0.062 - 0.039 * a.z);
      const back = (1 - Math.exp(-3.1 * before)) / 3.1;
      const X = a.x + a.vx * d;
      const Y = a.y + a.vy * d + size * 158 * age * age;
      const X0 = a.x + a.vx * back;
      const Y0 = a.y + a.vy * back + size * 158 * before * before;
      const fade = clamp((1 - p) * 1.76) * boost;
      const thick = size * (0.44 + 0.36 * a.z - 0.23 * p);
      const hot = p < 0.49;
      if (a.z > 0.46 && hot) line(a.x, a.y, X0, Y0, thick * 0.73, "#d77b0e", fade * 0.47);
      line(
        X0,
        Y0,
        X,
        Y,
        thick * 1.54,
        p < 0.65 ? "#cf6a0c" : "#b74203",
        fade * (hot ? 0.62 : 0.41),
      );
      line(X0, Y0, X, Y, thick, hot ? "#ffc039" : "#ff8b20", fade);
      line(
        X * 0.68 + X0 * 0.32,
        Y * 0.68 + Y0 * 0.32,
        X,
        Y,
        0.7 * thick,
        hot ? "#fff9cd" : "#ffdb65",
        fade,
      );
      if (i % 5 === 0) halo(X, Y, 3.7 * size, "#ff920c", fade * 0.6);
      if (i % 2 === 0 && p > a.split && p < a.split + 0.29) {
        // little branches where a grain breaks apart
        const b = (p - a.split) / 0.29;
        const r = (1.1 + 6.5 * b) * size;
        for (let j = 0; j < 5; j++) {
          const phi = a.spin + j * 1.256;
          line(
            X,
            Y,
            X + r * Math.cos(phi),
            Y + r * Math.sin(phi),
            size * 0.8,
            "#e17e0a",
            boost * (1 - b),
          );
        }
        halo(X, Y, 2.8 * size, "#ffe296", boost * (1 - b));
      }
    }
    halo(x, y, size * (8 + beat * 3.6 + heat * 3), "#ffcf29", 1);
    halo(x, y, size * (5 + beat * 2 + heat * 2), "#ffffce", 1);
    g.globalAlpha = 1;
    g.fillStyle = "#fffef4";
    g.beginPath();
    g.arc(x, y, (1.8 + 0.8 * beat + heat) * size, 0, TAU);
    g.fill();
  }

  return { paintHand, paintFuse };
}
