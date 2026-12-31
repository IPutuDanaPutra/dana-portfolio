// The cat's face on its head: ears, eyes, nose, mouth and whiskers, each on its own plane that turns with the head. The
// owner's rig (Dana-New-Year-2027-Paradev-v8.1, face.js).
import { createCoat, point } from "./coat";
import type { Pose } from "./poses";

const D = Math.PI / 180;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const SIDES = [-1, 1] as const;

export function createFace(
  c: OffscreenCanvasRenderingContext2D,
  fur: ImageBitmap,
  parts: ImageBitmap,
) {
  const coat = createCoat(fur);

  // hairs along the outline, rooted on the same surface
  let seed = 371;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const rim = Array.from({ length: 788 }, (_, i) => {
    const side = i % 2 ? -1 : 1;
    const [x, y, z] = point(0.5 + side * (0.196 + 0.242 * random()), 0.22 + 0.635 * random());
    return {
      x,
      y,
      z,
      across: 0.38 + random() * 1.16,
      down: Math.tanh(y * 0.13) * (0.82 + random() * 1.95) + 0.88 * (random() - 0.5),
      width: 0.14 + 0.2 * random(),
    };
  });

  const iris = new OffscreenCanvas(112, 112);
  const g = iris.getContext("2d");
  if (g) {
    g.translate(56, 56);
    const tone = g.createLinearGradient(0, -52, 0, 52);
    ["#281f13", "#595127", "#8a893c", "#b7b86d", "#e5dd8f"].forEach((color, i) =>
      tone.addColorStop(i / 4, color),
    );
    g.fillStyle = tone;
    g.fillRect(-56, -56, 112, 112);
    for (let i = 0; i < 188; i++) {
      g.rotate(Math.PI / 94);
      g.strokeStyle = i % 2 ? "#49331641" : "#fff8c72b";
      g.beginPath();
      g.moveTo(25 + (i % 7), 0);
      g.lineTo(58, Math.sin(i * 43) * 3);
      g.stroke();
    }
  }

  function dot(x: number, y: number, rx: number, ry: number, color: string) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function eye(side: number, open: number, dx: number, dy: number, smile: number) {
    const o = clamp(open);
    const bend = (1 - o) * (1.6 - 5 * smile);
    c.rotate(-0.132 * side);
    c.lineCap = "round";
    const lid = () => {
      c.moveTo(-9.2, 0);
      c.bezierCurveTo(-6.9, bend - 10.2 * o, 6.9, bend - 10.2 * o, 9.2, 0);
    };
    if (o > 0.023) {
      c.save();
      c.beginPath();
      lid();
      c.bezierCurveTo(6.6, bend + 10.4 * o, -6.6, bend + 10.4 * o, -9.2, 0);
      c.closePath();
      c.fillStyle = "#6e5033";
      c.fill();
      c.clip();
      const x = dx * 2.86 - 0.62 * side;
      const y = dy * 2.23;
      c.drawImage(iris, x - 13.6, y - 12, 27.2, 24);
      const size = 5.32 + 0.52 * smile;
      dot(x, y, size * 0.925, size * 1.215, "#1c150f");
      dot(x, y, size * 0.877, size * 1.148, "#100f0f");
      const shade = c.createLinearGradient(0, -7 * o, 0, 7 * o);
      shade.addColorStop(0, "#3c210fe6");
      shade.addColorStop(0.43, "#281b1404");
      shade.addColorStop(0.84, "#fff78a09");
      shade.addColorStop(1, "#371f188c");
      c.fillStyle = shade;
      c.fillRect(-12, -12, 24, 24);
      dot(x * 0.65 - 1.3, y * 0.5 - 2.9, 4.72, 2.23, "#e6f4ff26");
      dot(x * 0.65 - 2.15, y * 0.58 - 2.91, 1.19, 1.36, "#ffffff");
      dot(x * 0.65 + 0.42, y * 0.52 - 3.15, 0.53, 0.6, "#fffdf1");
      dot(x * 0.4 + 3.21, y * 0.4 + 2.53, 0.52, 0.51, "#fffcee96");
      c.restore();
    }
    c.beginPath();
    lid();
    c.lineWidth = 0.92 + 0.19 * (1 - o);
    c.strokeStyle = "#381f17";
    c.stroke();
  }

  return function draw([yawTo, pitchTo, roll, gx, gy, open, mouth, left, right, smile]: Pose) {
    const yaw = clamp(yawTo, -25, 25);
    const pitch = clamp(pitchTo, -21, 21);
    const a = Math.cos(yaw * D);
    const b = Math.sin(yaw * D);
    const d = Math.cos(pitch * D);
    const e = Math.sin(pitch * D);
    c.save();
    c.rotate(roll * D);
    /** A small flat piece at x, y, z of the head, leaning by `slope` and `tilt`. */
    const plane = (
      x: number,
      y: number,
      z: number,
      slope: number,
      tilt: number,
      paint: () => void,
    ) => {
      c.save();
      c.transform(
        a + b * slope,
        e * (b - a * slope),
        b * tilt,
        d - e * a * tilt,
        x * a + z * b,
        y * d + e * (x * b - z * a),
      );
      paint();
      c.restore();
    };

    for (const side of SIDES) {
      const turn = side < 0 ? left : right;
      plane(side * (22.09 - Math.max(0, turn) * 0.082), -13.29, -1, side * 0.09, -0.086, () => {
        c.rotate(side * turn * 0.79 * D);
        c.scale(1.02, 1.052);
        c.drawImage(parts, side < 0 ? 448 : 896, 0, 448, 448, -72 - side * 25, -62, 144, 144);
      });
    }
    coat(c, a, b, d, e, roll * D);

    c.save();
    const opacity = c.globalAlpha;
    c.lineCap = "round";
    // one by one on purpose: gathered into a few long paths they cost an Intel graphics card far more
    for (const { x, y, z, across, down, width } of rim) {
      const Z = (z * a - x * b) * d + y * e;
      if (Math.abs(Z) > 10) continue;
      const u = x * a + z * b;
      const v = y * d + e * (x * b - z * a);
      c.globalAlpha = opacity * clamp((10 - Math.abs(Z)) * 0.21);
      c.strokeStyle = y < 3 ? "#a558184f" : "#dfc3a66a";
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(u, v);
      c.lineTo(u + (x < 0 ? -across : across), v + down);
      c.stroke();
    }
    c.restore();

    for (const side of SIDES) {
      plane(16.2 * side, 0.32, 31.15, -0.392 * side, -0.038, () =>
        eye(side, side > 0 && open < 0 ? 1 : Math.abs(open), gx, gy, smile),
      );
    }
    const up = Math.min(e, 0);
    plane(0, 13.97 + up * 4.9, 41.3, 0, -0.34, () => {
      const nose = c.createLinearGradient(0, -3, 0, 3.7);
      nose.addColorStop(0, "#efa38e");
      nose.addColorStop(0.32, "#ce8268");
      nose.addColorStop(0.76, "#9b4f42");
      nose.addColorStop(1, "#612c25");
      c.beginPath();
      c.moveTo(0, 3.6);
      c.bezierCurveTo(-2.4, 3, -6.64, -1.94, -3.79, -2.69);
      c.quadraticCurveTo(0, -3.15, 3.79, -2.69);
      c.bezierCurveTo(6.64, -1.94, 2.4, 3, 0, 3.6);
      c.fillStyle = nose;
      c.fill();
      dot(-1.5, -1.9, 1.28, 0.52, "#f3c8a4bc");
      for (const side of SIDES) {
        c.beginPath();
        c.moveTo(side * 3.99, -0.52);
        c.bezierCurveTo(side * 3.41, 0.71, side * 2.67, -0.45, side * 2.05, 1.55);
        c.bezierCurveTo(side * 1.31, 0.04, side * 2.32, -0.67, side * 3.99, -0.52);
        c.fillStyle = "#65302b";
        c.fill();
      }
      dot(0.03, 1.4, 0.18, 1.37, "#783c2d66");
    });
    plane(0, 14.8 + up * 5.9, 39, 0, -0.46, () => {
      const m = clamp(mouth);
      if (m > 0.03) {
        dot(0, 7.53 + m, 4.21 * Math.sqrt(m), m * 4.15, "#512c25");
        dot(0, 8 + 2.12 * m, 3.7 * Math.sqrt(m), m * 2.13, "#e6998b");
      }
      c.lineCap = "round";
      c.strokeStyle = "#683927";
      c.lineWidth = 0.53;
      c.beginPath();
      c.moveTo(0, 1.55);
      c.lineTo(0, 6.01);
      c.stroke();
      for (const side of SIDES) {
        c.beginPath();
        c.moveTo(0, 5.88);
        c.quadraticCurveTo(side * 3.65, 9.88 + m, side * 8.62, 6.44 - smile * 1.63);
        c.stroke();
      }
    });
    for (const side of SIDES) {
      plane(side * 11, 15 + up * 5, 37.2, side * -0.42, -0.46, () => {
        for (let i = 0; i < 3; i++) {
          dot(side * i * 0.68, 2.05 * i, 0.48, 0.36, "#896554ac");
          dot(side * (2.65 + i * 0.48), 0.95 + 2 * i, 0.38, 0.31, "#8658328d");
        }
        for (let j = 0; j < 4; j++) {
          c.lineWidth = 0.53 - 0.055 * j;
          c.strokeStyle = "#80644787";
          c.beginPath();
          c.moveTo(0, j * 2.22);
          c.quadraticCurveTo(
            side * (22 - j),
            j * 4.19 - 3,
            side * (42 - j * 2),
            j * 7.7 - 1 + smile * 1.6,
          );
          c.stroke();
          c.lineWidth = 0.285;
          c.strokeStyle = "#fff9ea";
          c.stroke();
        }
      });
    }
    c.restore();
  };
}
