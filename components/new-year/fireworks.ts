// The sky of the New Year page: eight shapes of fireworks over a night that falls when one is lit. The owner's design
// (Dana-New-Year-2027-Paradev-v8.1, sky.js), same shapes, colours, paths and timing. It runs in a worker.

export type Origin = { x: number; y: number; dir: number; tilt: number; still: boolean };
type Point = [number, number];
type Path = (t: number) => Point;
type Palette = [name: string, main: string, pale: string, warm: string];
type Spark = { u: number; v: number; z: number; color: string; phase: number };
type Bloom = { x: number; y: number; size: number; delay: number; spin: number };
type Shot = {
  blooms: Bloom[];
  born: number;
  x: number;
  y: number;
  r: number;
  ex: number;
  ey: number;
  shape: number;
  palette: Palette;
  sparks: Spark[];
  still: boolean;
  path: Path;
  dir: number;
  dusk: number;
  fly: number;
  duration: number;
  time: number;
  fade: number;
};

const TAU = 2 * Math.PI;
const SHAPES = [
  "Chrysanthemum",
  "Heart",
  "Saturn",
  "Willow",
  "Star",
  "Peony",
  "2027",
  "Frangipani",
];
const [CHRYSANTHEMUM, HEART, SATURN, WILLOW, STAR, PEONY, YEAR, FRANGIPANI] = [
  0, 1, 2, 3, 4, 5, 6, 7,
];
const PALETTES: Palette[] = [
  ["Champagne", "#fcbe43", "#ffe6a1", "#fe7537"],
  ["Rose", "#ff407d", "#ffb0bc", "#ff5751"],
  ["Sapphire", "#6497ff", "#affcff", "#c39aff"],
  ["Jade", "#35f1b7", "#b6ffdd", "#f3d168"],
  ["Violet", "#b78aff", "#ff9ade", "#d2cbff"],
  ["Coral", "#ff6447", "#ffce60", "#ff9d80"],
  ["Silver", "#c6e9ff", "#fff5d3", "#fcc45a"],
  ["Bali", "#ffd975", "#fffbdf", "#ff8972"],
];
const clamp = (t: number) => Math.max(0, Math.min(1, t));

/** The dots of "2027", around the middle. */
function yearPoints() {
  const c = new OffscreenCanvas(210, 70).getContext("2d");
  const points: Point[] = [];
  if (!c) return points;
  c.fillStyle = "#fff";
  c.font = "900 72px Arial, sans-serif";
  c.fillText("2027", 20, 60);
  const { data } = c.getImageData(0, 0, 210, 70);
  for (let y = 0; y < 70; y += 3)
    for (let x = 0; x < 210; x += 3)
      if ((data[(y * 210 + x) * 4 + 3] ?? 0) > 80) points.push([(x - 100) / 88, (y - 35) / 88]);
  return points;
}
function star(t: number): Point {
  const k = t * 10;
  const i = Math.floor(k);
  const a = (i * TAU) / 10 - Math.PI / 2;
  const b = a + TAU / 10;
  const r = i % 2 ? 0.43 : 1;
  const s = 1.43 - r;
  return [
    Math.cos(a) * r * (1 - k + i) + Math.cos(b) * s * (k - i),
    Math.sin(a) * r * (1 - k + i) + Math.sin(b) * s * (k - i),
  ];
}

export function createFireworks(canvas: OffscreenCanvas) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("no canvas");
  const c = context;
  const year = yearPoints();
  let W = 1;
  let H = 1;
  let scale = 1;
  let index = 0;
  let shots: Shot[] = [];
  let preview: (Origin & ReturnType<typeof destination>) | null = null;
  let dusk = 0; // the night that falls while somebody takes aim
  let stamp = 0;
  let darkness = 0; // how far the night has fallen, 0 to 1
  let inset = 0;
  let bare = false;
  let pressure = 0; // frames are being missed: secondary sparks are shed, never the flight, the shape or the timing

  /** `bare`: the page itself goes dark (launcher.ts), the canvas only holds the lights and stays `edge` px clear of the
   *  upper and lower edge of the screen. */
  function resize(width: number, height: number, density: number, edge: number) {
    inset = edge;
    bare = edge > 0;
    scale = Math.min(density, 2, Math.sqrt(1_600_000 / (width * height)));
    W = width;
    H = height;
    canvas.width = W * scale;
    canvas.height = (H - 2 * inset) * scale;
    c.setTransform(scale, 0, 0, scale, 0, -inset * scale);
  }

  function destination({ x, y, tilt, dir }: Origin, aimed: boolean) {
    const r = Math.min(W * 0.344, H * 0.267, 266);
    const targetX = aimed ? 0.49 + tilt * 0.014 : 0.5 + Math.sin(index * 2.4) * 0.083;
    const targetY = aimed ? 0.43 - tilt * 0.003 : 0.395 + Math.cos(index * 1.7) * 0.055;
    const margin = r * 1.12 + 6;
    const ex = Math.max(margin, Math.min(W - margin, W * targetX));
    const ey = Math.max(margin, Math.min(H - margin, H * targetY, y - 38));
    const length = Math.hypot(ex - x, ey - y);
    const h = Math.min(
      length * 0.74,
      Math.max(length * 0.47, ((y - ey) * 0.975) / Math.max(0.3, -Math.sin(dir))),
    );
    const cx = x + h * Math.cos(dir);
    const cy = y + h * Math.sin(dir);
    const path: Path = (t) => [
      x + (2 * (cx - x) + (x - 2 * cx + ex) * t) * t,
      y + (2 * (cy - y) + (y - 2 * cy + ey) * t) * t,
    ];
    return { ex, ey, path, r };
  }

  function bouquet(ex: number, ey: number, r: number, shape: number) {
    const blooms: Bloom[] = [];
    const angles = [-2.61, -0.79, 0.48, 2.57, -1.56];
    const many = shape === CHRYSANTHEMUM || shape === WILLOW || shape === PEONY;
    angles.slice(0, many ? 5 : 3).forEach((at, j) => {
      const angle = at + 0.21 * Math.sin(shape * 2 + j);
      const size = r * (0.14 + 0.11 * Math.random());
      const spacing = r * (0.99 + 0.26 * Math.random());
      const x = ex + spacing * Math.cos(angle);
      const y = ey + spacing * Math.sin(angle);
      if (x < size || x > W - size || y < size || y > H - size) return;
      blooms.push({ x, y, size, delay: 0.31 + 0.137 * j, spin: angle * 4 });
    });
    return blooms;
  }

  function sparksOf(shape: number, palette: Palette) {
    const sparks: Spark[] = [];
    const count =
      shape === YEAR ? year.length : shape === WILLOW ? 90 : shape === FRANGIPANI ? 250 : 166;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const a = t * TAU;
      const s = i % 4 ? 0.66 + Math.random() * 0.39 : 0.23 + Math.random() * 0.43;
      let u = s * Math.cos(a);
      let v = s * Math.sin(a);
      if (shape === HEART) {
        u = Math.sin(a) ** 3;
        v =
          -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 -
          0.13;
      } else if (shape === SATURN) {
        if (i % 3) {
          u = Math.cos(a) * 1.1;
          v = Math.sin(a) * 0.22 - u * 0.37;
        } else {
          u *= 0.54;
          v *= 0.54;
        }
      } else if (shape === WILLOW) {
        v = -0.94 * Math.abs(Math.sin(a)) * s;
      } else if (shape === STAR) {
        [u, v] = star(t);
      } else if (shape === PEONY) {
        u *= Math.sqrt(Math.random());
        v *= Math.sqrt(Math.random());
      } else if (shape === YEAR) {
        [u, v] = year[i] as Point;
      } else if (shape === FRANGIPANI) {
        const petal = Math.floor(i / 50);
        const b = ((i % 50) / 50) * TAU;
        const local = 0.53 - 0.47 * Math.cos(b);
        const wing = 0.25 * Math.sin(b) * (0.46 + local) + 0.16 * local * local;
        const turn = (petal * TAU) / 5 - Math.PI / 2;
        u = local * Math.cos(turn) - wing * Math.sin(turn);
        v = local * Math.sin(turn) + wing * Math.cos(turn);
      }
      const jitter = shape === YEAR ? 0 : 0.042;
      const [, main, pale, warm] = palette;
      sparks.push({
        u: u + (Math.random() - 0.5) * jitter,
        v: v + (Math.random() - 0.5) * jitter,
        z: Math.random(),
        color:
          shape === FRANGIPANI
            ? Math.hypot(u, v) < 0.45
              ? main
              : i % 6
                ? pale
                : warm
            : ([main, pale, warm][i % 3] ?? main),
        phase: Math.random() * TAU,
      });
    }
    return sparks;
  }

  // ---- brushes

  const sprites = new Map<string, OffscreenCanvas>();
  function glow(x: number, y: number, r: number, color: string, opacity: number) {
    if (opacity <= 0.002 || r <= 0) return;
    const large = r > 85;
    const key = color + large;
    let sprite = sprites.get(key);
    if (!sprite) {
      const size = large ? 256 : 32;
      const h = size / 2;
      sprite = new OffscreenCanvas(size, size);
      const p = sprite.getContext("2d");
      if (!p) return;
      const g = p.createRadialGradient(h, h, 0, h, h, h);
      g.addColorStop(0, color);
      g.addColorStop(0.25, `${color}8a`);
      g.addColorStop(1, `${color}00`);
      p.fillStyle = g;
      p.fillRect(0, 0, size, size);
      sprites.set(key, sprite);
    }
    c.globalAlpha = clamp(opacity);
    c.drawImage(sprite, x - r, y - r, 2 * r, 2 * r);
  }
  function stroke(
    x: number,
    y: number,
    X: number,
    Y: number,
    w: number,
    color: string,
    alpha: number,
  ) {
    c.globalAlpha = clamp(alpha);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }

  /** The page goes dark under the sky: an ellipse of deep blue, lighter toward the upper middle. */
  function night(opacity: number) {
    if (opacity <= 0) return;
    const rx = W * (bare ? 0.7 : 0.5 * Math.SQRT2);
    const ry = H * (bare ? 0.5 : 0.62 * Math.SQRT2);
    c.save();
    c.translate(W * 0.5, H * 0.38);
    c.scale(rx, ry);
    const sky = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    // bare, only what is lighter than the dark of the page, down to nothing before the edges
    sky.addColorStop(0, bare ? "#253a4a38" : "#090f21");
    sky.addColorStop(1, bare ? "#253a4a00" : "#010517");
    c.globalAlpha = Math.min(1, opacity);
    c.fillStyle = sky;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }

  /** A satellite bloom that answers the big one. */
  function echo({ x, y, size, delay, spin }: Bloom, age: number, palette: Palette, fade: number) {
    const [, main, pale, warm] = palette;
    const a = age - delay;
    if (a < 0 || a > 1.06) return;
    const alpha = clamp(1.35 - a * 1.38) * fade;
    glow(x, y, size * 1.6, warm, alpha * 0.49);
    glow(x, y, size * 0.67, "#fff5cf", clamp(1 - a * 8));
    for (let j = 0; j < 26; j++) {
      const v = spin + (j * TAU) / 26 + 0.047 * Math.sin(j * 81);
      const length = size * (0.55 + 0.5 * Math.abs(Math.sin(13 * j + spin)));
      const tx = length * Math.cos(v);
      const ty = length * Math.sin(v);
      const now = 1 - Math.exp(-a * 4.6);
      const past = 1 - Math.exp(-Math.max(0, a - 0.14) * 4.6);
      const X = x + tx * now;
      const Y = y + ty * now + size * a * a * 0.63;
      const lit = alpha * (0.72 + 0.28 * Math.sin(v * 3 + a * 19));
      const fell = size * Math.max(0, a - 0.14) ** 2 * 0.63;
      stroke(x + tx * past, y + ty * past + fell, X, Y, 1.04, j % 3 ? pale : warm, lit * 0.84);
      stroke(X, Y, X + 0.45, Y + 1, 1.65, j % 2 ? "#fffbe3" : pale, lit);
      if (j % 3 === 0) glow(X, Y, 6, main, lit);
    }
  }

  function flight(s: Shot) {
    const { x, y, dir, path, fly, time } = s;
    const [, main, pale] = s.palette;
    const t = time / fly;
    if (t >= 1.55) return;
    const ignition = clamp(1 - time * 4);
    glow(x, y, Math.min(W, H) * 0.45, "#ff6d28", ignition * 0.36);
    glow(x, y, 125, "#ff9137", ignition * 0.86);
    glow(x + 15 * Math.cos(dir), y + 15 * Math.sin(dir), 36, "#fffacd", ignition);
    // a faint drifting wake behind the hot leading spark
    for (let i = 0; i < 18; i++) {
      const b = i / 18;
      const age = time - b * fly;
      if (age < 0 || age > 0.63) continue;
      const [sx, sy] = path(b);
      const alpha = 0.16 * clamp(1 - age / 0.63);
      glow(sx + age * (16 + Math.sin(i) * 19), sy - age * 26, 9 + age * 41, "#b7b4ba", alpha);
    }
    // short embers from the mouth, gravity on the trailing tips
    if (time < 0.45) {
      for (let j = 0; j < 24; j++) {
        const angle = dir + 0.49 * Math.sin(37.48 * j);
        const v = 75 + ((j * 89) % 137);
        const life = time / 0.45;
        const d = v * time * (1 - 0.58 * life);
        const dx = Math.cos(angle) * d;
        const dy = Math.sin(angle) * d;
        const fall = 164 * time * time;
        const lit = clamp(1.15 - life * 1.32);
        const color = j % 2 ? pale : "#ffb244";
        stroke(x + dx, y + dy + fall, x + dx * 0.83, y + dy * 0.83 + fall * 0.67, 1.25, color, lit);
        glow(x + dx, y + dy + fall, 3.1, pale, lit * 0.64);
      }
    }
    for (let j = 0; j < 49; j++) {
      const k = t - j * 0.011;
      if (k > 1 || k < 0) continue;
      const [X, Y] = path(k);
      const [xx, yy] = path(Math.max(0, k - 0.014));
      const q = 1 - j / 49;
      stroke(X, Y, xx, yy, 3 * q + 0.2, main, q * q);
      const d = j * 0.28;
      const twist = Math.cos(18 * k) * d;
      stroke(X + twist, Y + d, xx + twist, yy + d, 1, pale, q);
    }
    if (t < 1) {
      const [X, Y] = path(t);
      glow(X, Y, 40, main, 0.8);
      glow(X, Y, 14, pale, 1);
      glow(X, Y, 6, "#ffffff", 1);
    }
  }

  function burst(s: Shot, age: number, lean: boolean) {
    const { ex, ey, x, y, r, shape, fade, still } = s;
    const [, main, pale, warm] = s.palette;
    const willow = shape === WILLOW;
    if (!still) {
      glow(x, y, Math.min(W, H) * 0.58, main, fade * (0.18 * Math.exp(-age * 3) + 0.041));
      for (let j = 0; j < 13; j += lean ? 3 : 1) {
        const a = j * 2.4;
        const rad = r * (0.29 + Math.sin(j * 59) * 0.12) * (1 - Math.exp(-age * 3.5));
        glow(
          ex + rad * Math.cos(a) + age * r * 0.085,
          ey + rad * Math.sin(a) - age * r * 0.124,
          r * (0.21 + age * 0.29),
          j % 3 ? warm : "#d1c1bd",
          0.047 * fade * clamp(age * 7),
        );
      }
      for (const b of s.blooms) echo(b, age, s.palette, fade);
    }
    const drag = (a: number) => 1 - Math.exp(-a * (willow ? 2.55 : 4.2));
    const spread = drag(age);
    const g = willow ? 0.49 : shape === YEAR ? 0.046 : 0.135;
    glow(ex, ey, r * 1.6, main, 0.225 * fade);
    glow(ex, ey, r * 0.6, "#fff2cf", 0.83 - age * 2.8);
    if (!still) {
      for (let i = 0; i < (lean ? 26 : 68); i++) {
        const a = i * 2.39996;
        const rad = r * spread * (0.15 + ((i * 37) % 79) / 149);
        const xx = rad * Math.sin(a);
        const yy = rad * Math.cos(a);
        const dy = r * age * age * 0.19;
        const lit = clamp(1.16 - age * 1.3) * (0.65 + 0.32 * Math.sin(i + age * 12));
        stroke(
          ex + xx,
          ey + yy + dy,
          ex + xx * 0.58,
          ey + yy * 0.58 + dy * 0.73,
          1,
          pale,
          lit * 0.68,
        );
        glow(ex + xx, ey + yy + dy, 4, pale, lit);
      }
    }
    for (const o of s.sparks) {
      const fall = (a: number) => a * a * g * (1 + o.z * (willow ? 0.36 : 0.06));
      const X = ex + o.u * r * spread;
      const Y = ey + (o.v * spread + fall(age)) * r;
      const alpha =
        fade *
        (0.81 + 0.19 * Math.sin(o.phase + age * 17)) *
        (shape === YEAR ? 1 : clamp(1.85 - age * (0.44 + o.z * 0.55)));
      if (alpha < 0.015) continue;
      const reach = willow
        ? 0.73
        : shape === YEAR
          ? 0.17
          : shape === CHRYSANTHEMUM || shape === PEONY
            ? 0.47
            : 0.335;
      const length = reach * (0.55 + o.z * 0.45);
      const base = age - Math.min(age, length);
      const start = drag(base);
      const trail = o.z * (willow ? 0.27 : shape === YEAR ? 0.038 : 0.13);
      if (!lean) {
        const fromX = ex + o.u * r * start * (1 - trail);
        const fromY = ey + (o.v * start * (1 - trail) + fall(base)) * r;
        stroke(X, Y, fromX, fromY, 3 * o.z + 0.5, o.color, alpha * 0.15);
      }
      let lastX = X;
      let lastY = Y;
      for (let j = lean ? 2 : 1; j <= 4; j += lean ? 2 : 1) {
        const a = Math.max(0, age - (length * j) / 4);
        const b = drag(a) * (1 - (trail * j) / 4);
        const tx = ex + o.u * r * b;
        const ty = ey + (o.v * b + fall(a)) * r;
        stroke(lastX, lastY, tx, ty, 2.18 - j * 0.41, o.color, alpha * (1 - j * 0.205));
        lastX = tx;
        lastY = ty;
      }
      if (!still && !lean && o.z > 0.42 && shape !== YEAR && age > 0.17) {
        for (let j = 1; j <= 3; j++) {
          const delay = 0.065 * j * o.z;
          const at = Math.max(0, age - delay);
          const u = drag(at);
          const px = ex + o.u * r * u + Math.sin(o.phase * j) * delay * 32;
          const py = ey + (o.v * u + fall(at)) * r + delay * delay * 270;
          stroke(
            px,
            py,
            px + 0.36,
            py + 1,
            1,
            pale,
            alpha * (0.55 + 0.34 * Math.sin(age * 24 + j * o.phase)),
          );
        }
      }
      const m = (shape === YEAR ? 0.88 : 1.1) + o.z * 0.88;
      c.globalAlpha = alpha;
      c.fillStyle = o.color;
      c.beginPath();
      c.arc(X, Y, m, 0, TAU);
      c.fill();
      if (o.z > 0.58) {
        glow(X, Y, m * 5, o.color, alpha * 0.81);
        stroke(X, Y, X + 0.2, Y, 0.98, "#fffcef", alpha);
        if (Math.sin(age * 15 + o.phase) > 0.87 && shape !== YEAR) {
          stroke(X - 4, Y, X + 4, Y, 0.7, "#fff9de", alpha);
          stroke(X, Y - 5, X, Y + 5, 0.8, "#fff9de", alpha);
        }
      }
    }
  }

  function crosshair({ path, ex, ey, still }: NonNullable<typeof preview>, now: number) {
    const phase = still ? 0 : (now % 900) / 900;
    for (let j = 0; j < 22; j++) {
      const t = (j + phase) / 23;
      const [x, y] = path(t);
      stroke(x, y, x + 0.2, y, 2.3, "#ffe5b0", 0.98 - t * 0.38);
    }
    const size = still ? 7 : 7 + 2 * Math.sin(phase * TAU);
    glow(ex, ey, 22, "#ffac3c", 0.95);
    stroke(ex - size, ey, ex + size, ey, 1.4, "#fff6d5", 1);
    stroke(ex, ey - size, ex, ey + size, 1.4, "#fff6d5", 1);
  }

  return {
    resize,
    aim(origin: Origin | null) {
      preview = origin && { ...destination(origin, true), ...origin };
    },
    /** Sends one up and says what it will be. */
    launch(origin: Origin, aimed: boolean, now: number) {
      const { x, y, still, dir } = origin;
      const { r, ex, ey, path } = destination(origin, aimed);
      const n = index++;
      const shape = n % 8;
      const palette = PALETTES[(n + Math.floor(n / 8) * 3) % 8] as Palette;
      shots.push({
        blooms: still ? [] : bouquet(ex, ey, r, shape),
        born: now,
        x,
        y,
        r,
        ex,
        ey,
        shape,
        palette,
        sparks: sparksOf(shape, palette),
        still,
        path,
        dir,
        dusk,
        fly: still ? 0 : 0.72,
        duration: still ? 0.74 : shape === WILLOW ? 2.44 : shape === YEAR ? 2.18 : 2.04,
        time: 0,
        fade: 1,
      });
      if (shots.length > (W < 760 ? 5 : 8)) shots.shift();
      return `${palette[0]} · ${SHAPES[shape]}`;
    },
    /** The light that falls back on the hand; the small echoes run on the clock of the satellite blooms. */
    light(now: number) {
      let shine = 0;
      let dark = dusk * 0.84;
      let color = "#ffc372";
      for (const s of shots) {
        if (s.still) continue;
        const t = Math.max(0, (now - s.born) / 1000);
        const a = t - s.fly;
        const fade = clamp((s.duration - a) / 0.78);
        dark = Math.max(dark, clamp(s.dusk * 0.92 + t / 0.42) * fade);
        let intensity = 0.24 + Math.exp(-t * 6) * 0.32;
        if (a >= 0) {
          intensity += Math.exp(-a * 2.9) * 1.19;
          for (const b of s.blooms)
            if (a >= b.delay) intensity += 0.43 * Math.exp(-(a - b.delay) * 7);
        }
        if (intensity * fade > shine) {
          shine = intensity * fade;
          color = s.palette[1];
        }
      }
      return { dark, shine, color };
    },
    /** How dark the page is, 0 to 1. */
    get darkness() {
      return darkness;
    },
    get active() {
      return !!preview || shots.length > 0 || dusk > 0;
    },
    /** One frame. */
    draw(now: number) {
      c.setTransform(scale, 0, 0, scale, 0, -inset * scale);
      c.clearRect(0, 0, W, H);
      c.lineCap = "round";
      shots = shots.filter((s) => (now - s.born) / 1000 < s.duration + s.fly);
      const span = now - stamp;
      const passed = Math.min(0.045, Math.max(0.001, span / 1000));
      pressure = span === now ? 0 : Math.max(0, Math.min(12, pressure + (span > 22 ? 2 : -0.48)));
      stamp = now;
      const lean = pressure >= 5 || shots.length > 2;
      dusk = preview ? Math.min(1, dusk + passed * 4.2) : Math.max(0, dusk - passed * 2.18);
      if (!this.active) {
        pressure = stamp = darkness = 0;
        return;
      }
      darkness = 0;
      for (const s of shots) {
        s.time = Math.max(0, (now - s.born) / 1000);
        s.fade = clamp((s.duration + s.fly - s.time) / 0.78);
        darkness = Math.max(darkness, clamp(s.dusk * 0.92 + s.time / 0.42) * s.fade);
      }
      darkness = Math.max(darkness * 0.99, dusk * 0.94);
      night(darkness);
      if (preview) crosshair(preview, now);
      c.globalCompositeOperation = "lighter";
      for (const s of shots) {
        if (!s.still) flight(s);
        const age = s.time - s.fly;
        if (age >= 0) burst(s, s.still ? 0.87 : age, lean);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    },
  };
}
