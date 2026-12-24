// The Santa hat of the holiday theme: a soft cone of red felt, its fleece cuff and its pompom, drawn on a canvas. The
// owner's design (Dana-Mailbox-Paradev-v6, `winterTrim`), same shapes, light and random seed. The cloth is a mesh of
// elliptical ribs whose normals are worked out again in every pose, so the light stays where it is while the hat sways.

const { PI, sin, cos, min, max, sqrt, abs } = Math;
/** The hat's own drawing plane; the canvas shows it at half the size, still three times the pixels of the screen. */
const PLANE = { width: 560, height: 424 };

type Context = OffscreenCanvasRenderingContext2D;
type Vertex = { x: number; y: number; z: number; light: number };

const CURVE = [-0.07, -0.01, 0.1, 0.25, 0.45, 0.7, 1.02, 1.39, 1.77, 2.14, 2.5, 2.81, 3.04];
const RADII = [73, 70, 65, 60, 54, 47, 39, 31, 24, 18, 13, 8, 2];
const RIBS = 32;
const SPOKES = 44;

export function createHat(canvas: OffscreenCanvas) {
  let seed = 1877;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const context = (target: OffscreenCanvas): Context => {
    const c = target.getContext("2d");
    if (!c) throw new Error("no canvas");
    return c;
  };
  const pad = (width: number, height: number) => context(new OffscreenCanvas(width, height));

  /** Clumps of short wool fibres, with the warm key light at the upper left. */
  function pompom() {
    const c = pad(128, 128);
    c.scale(2, 2);
    const [x, y, rx, ry] = [32, 32, 19.8, 20];
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const ball = c.createRadialGradient(-0.26, -0.38, 0, -0.26, -0.38, 1.48);
    ball.addColorStop(0, "#fffef7");
    ball.addColorStop(0.49, "#f0f1f3");
    ball.addColorStop(0.77, "#bdc1cc");
    ball.addColorStop(1, "#777e8f");
    c.fillStyle = ball;
    c.beginPath();
    c.arc(0, 0, 1, 0, 2 * PI);
    c.fill();
    c.restore();
    for (let i = 0; i < 1850; i++) {
      const a = random() * 2 * PI;
      const r = sqrt(random());
      const u = r * cos(a);
      const v = r * sin(a);
      const ox = x + rx * u;
      const oy = y + ry * v;
      const b = min(
        255,
        241 -
          38 * v -
          15 * u -
          23 * r ** 4 +
          random() * 36 -
          14 +
          6 * sin(ox * 0.51 + sin(oy * 0.66)),
      );
      c.strokeStyle = `rgba(${b},${b + 1},${b + max(-3, (235 - b) * 0.19)},.66)`;
      c.lineWidth = random() * 0.86 + 0.28;
      const f = a + random() * 1.9 - 0.95;
      c.beginPath();
      c.moveTo(ox, oy);
      c.quadraticCurveTo(
        ox + cos(f + 0.75) * 2,
        oy + sin(f + 0.75) * 2,
        ox + cos(f) * 3.8,
        oy + sin(f) * 3.8,
      );
      c.stroke();
    }
    return c.canvas;
  }

  /** One continuous cuff with a curved seam and a slight tilt. */
  function cuff() {
    const c = pad(560, 380);
    c.scale(2, 2);
    c.shadowColor = "#2f364974";
    c.shadowBlur = 9;
    c.shadowOffsetY = 6;
    c.fillStyle = "#838796";
    c.beginPath();
    c.ellipse(103, 154, 78, 12, 0.039, 0, 2 * PI);
    c.fill();
    c.shadowColor = "transparent";
    c.beginPath();
    c.moveTo(25, 138);
    c.bezierCurveTo(26, 116, 103, 120, 174, 132);
    c.bezierCurveTo(196, 134, 190, 164, 176, 165);
    c.bezierCurveTo(135, 173, 31, 169, 24, 156);
    c.closePath();
    const wool = c.createLinearGradient(0, 125, -2, 169);
    ["#fafafa", "#fefdfb", "#ebecef", "#b4bac7", "#848899"].forEach((s, i) =>
      wool.addColorStop(i / 4, s),
    );
    c.fillStyle = wool;
    c.fill();
    for (let i = 0; i < 9500; i++) {
      const t = random() * 2 - 1;
      const j = random() * 2 - 1;
      const h = 18 * min(1, sqrt((1 - abs(t)) * 7));
      const x = 105 + t * 81;
      const y = 147 + t * 4 + j * h + 1.35 * sin(x * 0.29) + 0.58 * sin(x * 0.74);
      const b = min(
        255,
        240 -
          22 * j -
          40 * max(0, j) ** 2 -
          18 * t * t -
          8 * t +
          random() * 39 -
          17 +
          4 * sin(y * 0.71 + x * 0.47),
      );
      c.strokeStyle = `rgba(${b},${b + 1},${b + max(-4, (239 - b) * 0.16)},.72)`;
      c.lineWidth = random() * 0.93 + 0.24;
      const d = j * 2.6 + random() * 1.8 - 0.9;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x - 1.3, y + d / 2, x + t * 2 + random() * 3 - 1.5, y + d);
      c.stroke();
    }
    return c.canvas;
  }

  const bob = pompom();
  const rim = cuff();
  const view = context(canvas);
  view.scale(0.5, 0.5);

  const W = 280;
  const H = 212;
  const felt = pad(W, H);
  const pixels = felt.createImageData(W, H);
  const { data } = pixels;
  const depth = new Float32Array(W * H);
  const grain = new Float32Array(W * H).map(() => random() * 14 - 7);
  const mesh: Vertex[] = Array.from({ length: (RIBS + 1) * SPOKES }, () => ({
    x: 0,
    y: 0,
    z: 0,
    light: 0,
  }));
  const at = (rib: number, spoke: number) =>
    mesh[rib * SPOKES + ((spoke + SPOKES) % SPOKES)] as Vertex;
  const sample = (list: number[], k: number) => {
    const n = k | 0;
    const from = list[n] ?? 0;
    return from + ((list[n + 1] ?? from) - from) * (k - n);
  };

  function triangle(a: Vertex, b: Vertex, c: Vertex) {
    const bx = b.x - a.x;
    const by = b.y - a.y;
    const cx = c.x - a.x;
    const cy = c.y - a.y;
    const det = bx * cy - by * cx;
    if (abs(det) < 0.0001) return;
    const x0 = max(0, Math.floor(min(a.x, b.x, c.x)));
    const x1 = min(W - 1, Math.ceil(max(a.x, b.x, c.x)));
    const y0 = max(0, Math.floor(min(a.y, b.y, c.y)));
    const y1 = min(H - 1, Math.ceil(max(a.y, b.y, c.y)));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const u = ((x - a.x) * cy - (y - a.y) * cx) / det;
        const v = ((y - a.y) * bx - (x - a.x) * by) / det;
        if (u < -0.003 || v < -0.003 || u + v > 1.003) continue;
        const z = a.z + u * (b.z - a.z) + v * (c.z - a.z);
        const p = y * W + x;
        if (z < (depth[p] ?? 0)) continue;
        depth[p] = z;
        const f = a.light + u * (b.light - a.light) + v * (c.light - a.light);
        const g = grain[p] ?? 0;
        const shine = f * f * f * f;
        data[p * 4] = 87 + 157 * f + g;
        data[p * 4 + 1] = 1 + 15 * f + 21 * shine + g * 0.62;
        data[p * 4 + 2] = 12 + 16 * f + 16 * shine + g * 0.64;
        data[p * 4 + 3] = 255;
      }
    }
  }

  /** Draws the hat bent by the wind (`flex`), its tip trailing behind (`lag`). */
  return function paint(flex: number, lag: number) {
    let x = 104;
    let y = 148;
    let angle = 0;
    for (let i = 0; i <= RIBS; i++) {
      const t = i / RIBS;
      const before = angle;
      angle = sample(CURVE, t * 12) + flex * sin(t * PI) * 0.68 + (lag - 0.42) * t * t * t;
      if (i) {
        x += sin((before + angle) / 2) * (222.72 / RIBS);
        y -= cos((before + angle) / 2) * (222.72 / RIBS);
      }
      const radius = sample(RADII, t * 12);
      for (let j = 0; j < SPOKES; j++) {
        const a = (j * 2 * PI) / SPOKES;
        const p = at(i, j);
        const wrinkle =
          0.049 * cos(7 * a + 4 * t) + 0.027 * sin(11 * a - 8 * t) + 0.022 * sin(19 * t + 4 * a);
        const pleat =
          (0.09 * cos(26 * t + 2.8 * sin(a * 2 + 0.72)) + 0.046 * sin(36 * t + 2 * cos(3 * a))) *
          sin(PI * t) ** 2;
        const r = radius * (1 + wrinkle + pleat);
        const side = r * cos(a);
        p.x = x + side * cos(angle);
        p.y = 22 + y + side * sin(angle) + r * 0.1 * sin(a);
        p.z = r * 0.81 * sin(a) + t * t * 23;
      }
    }
    for (let i = 0; i <= RIBS; i++) {
      for (let j = 0; j < SPOKES; j++) {
        const a = at(max(0, i - 1), j);
        const b = at(min(RIBS, i + 1), j);
        const c = at(i, j - 1);
        const d = at(i, j + 1);
        const p = at(i, j);
        const [dx, dy, dz] = [b.x - a.x, b.y - a.y, b.z - a.z];
        const [ex, ey, ez] = [d.x - c.x, d.y - c.y, d.z - c.z];
        const nx = dz * ey - dy * ez;
        const ny = dx * ez - dz * ex;
        const nz = dy * ex - dx * ey;
        const inv = 1 / (sqrt(nx * nx + ny * ny + nz * nz) || 1);
        const lambert = (-nx * 0.46 - ny * 0.68 + nz * 0.57) * inv;
        p.light = max(
          0,
          0.11 +
            0.89 * max(0, lambert) +
            0.16 * (1 - abs(nz * inv)) ** 3 -
            0.29 * max(0, (p.y - 132) / 26),
        );
      }
    }
    data.fill(0);
    depth.fill(-Infinity);
    for (let i = 0; i < RIBS; i++) {
      for (let j = 0; j < SPOKES; j++) {
        triangle(at(i, j), at(i + 1, j), at(i, j + 1));
        triangle(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
      }
    }
    felt.putImageData(pixels, 0, 0);
    view.clearRect(0, 0, PLANE.width, PLANE.height);
    view.drawImage(felt.canvas, 0, 0, PLANE.width, PLANE.height);
    view.drawImage(rim, 0, 44);
    view.save();
    view.shadowColor = "#2f1a1d50";
    view.shadowBlur = 3; // shadows do not follow the scale of the plane
    view.shadowOffsetY = 2;
    view.drawImage(bob, (x - 32) * 2, 44 + (y - 27) * 2);
    view.restore();
  };
}
