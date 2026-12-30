// The scene beside the portrait: the party hat on the corner of its frame, and the cat behind it that plays with the hat.
// Units are percent of the portrait's width, from its upper left corner. The owner's scene
// (Dana-New-Year-2027-Paradev-v8.1, kitten.js), same movements and paint. It runs in a worker.
import { createCuriosity, type Peek } from "./curiosity";
import { createFace } from "./face";
import {
  faceAt,
  HATS,
  HEADS,
  HITS,
  HOLD,
  REACHES,
  RESTING,
  sample,
  WAVE,
  type Pose,
} from "./poses";

export type CatPictures = Record<"hat" | "pompom" | "paws" | "coat" | "features", ImageBitmap>;
type Context = OffscreenCanvasRenderingContext2D;

const D = Math.PI / 180;
const WIDTH = 234;
const HEIGHT = 201;
const ABOVE = 90; // of it over the portrait's upper edge
const LENGTH = 3.3; // seconds of a scene
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => x * x * (3 - 2 * x);

function sparkle(c: Context, x: number, y: number, size: number, paint: string) {
  c.beginPath();
  c.moveTo(x, y - size);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    c.quadraticCurveTo(x, y, x + size * Math.cos(a), y + size * Math.sin(a));
  }
  c.fillStyle = paint;
  c.fill();
}
function gradient(c: Context, line: [number, number, number, number], colors: string[]) {
  const g = c.createLinearGradient(...line);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

export function createCat(canvas: OffscreenCanvas, pictures: CatPictures, start: number) {
  // drawn by the processor, 2 ms a frame: hundreds of fine hairs cost the graphics card of an Intel MacBook its frames
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("no canvas");
  const c = context;
  const resolution = canvas.width / WIDTH;
  const face = createFace(c, pictures.coat, pictures.features);
  const curiosity = createCuriosity(start);
  /** A picture made ready at the size it shows, so the fine foil does not flicker when it turns. */
  const scaled = (picture: ImageBitmap, units: number) => {
    const size = Math.ceil(units * resolution * 1.28);
    const layer = new OffscreenCanvas(size, size);
    const g = layer.getContext("2d");
    if (g) {
      g.imageSmoothingQuality = "high";
      g.drawImage(picture, 0, 0, size, size);
    }
    return layer;
  };
  const cone = scaled(pictures.hat, 70);
  // its soft shadow, blurred once and not in every frame
  const shade = new OffscreenCanvas(cone.width + 32, cone.height + 32);
  const softened = shade.getContext("2d");
  if (softened) {
    const away = shade.width * 2; // the hat itself is drawn outside, only its shadow falls in
    softened.shadowColor = "#00122848";
    softened.shadowBlur = 5 * 1.28;
    softened.shadowOffsetX = away;
    softened.drawImage(cone, 16 - away, 16);
  }
  const tuft = scaled(pictures.pompom, 21.4);

  let still = false;
  let covered = false;
  let scene = 0; // the one that plays
  let upNext = 0;
  let began: number | undefined;
  let offset = 0; // a scene that takes over from a pull or a peep starts a little later
  let clock = start;
  let hot = false;
  let hover = 0;
  let conceal = 0; // the cat hides while the fireworks are up
  let grabbed = false;
  let pull = 0;
  let lean = 0;
  let leaning = 0;
  let resume: Peek | undefined; // the peep a scene starts from
  let hat = { x: RESTING[0], y: RESTING[1], turn: RESTING[2] };
  let from = hat;
  // the pompom lags behind a push
  let swing = 0;
  let swinging = 0;
  let lastTurn = RESTING[2];

  function paw(x: number, y: number, turn: number, side: number, k: number) {
    if (k < 0.05) return;
    const at = clamp(Math.round(side), 0, 20);
    c.save();
    c.translate(x, y);
    c.rotate(turn * D);
    c.scale(k, k);
    c.drawImage(pictures.paws, (at % 7) * 80, Math.floor(at / 7) * 80, 80, 80, -15, -15, 30, 30);
    c.restore();
  }

  function head(x: number, y: number, k: number, pose: Pose, opacity: number) {
    c.save();
    // it stands behind the frame: nothing of it shows inside, nor to the left
    c.beginPath();
    c.rect(0, -ABOVE, WIDTH, HEIGHT - 1);
    c.roundRect(0, 0, 100, 100, 33);
    c.clip("evenodd");
    c.beginPath();
    c.rect(70, -ABOVE, WIDTH - 71, HEIGHT - 3);
    c.clip();
    c.globalAlpha = opacity * (1 - conceal);
    const neck = c.createRadialGradient(x - 22, y + 9, 5, x - 25, y + 15, 40);
    neck.addColorStop(0, "#68402b");
    neck.addColorStop(0.57, "#c6a78a");
    neck.addColorStop(0.82, "#eee3d5");
    neck.addColorStop(1, "#fffaf4");
    c.fillStyle = neck;
    c.beginPath();
    c.ellipse(x - 35 * k, Math.min(69, y + 14), 38 * k, 21 * k, -0.24, 0, Math.PI * 2);
    c.fill();
    c.translate(x, y);
    c.scale(k, k);
    face(pose);
    c.restore();
  }

  function arm(t: number) {
    const [x, y, turn, side, k] = sample(
      scene === 2 && t > 2.21 ? WAVE : (REACHES[scene] ?? WAVE),
      t,
    );
    if (k <= 0.05) return;
    const [baseX, baseY] = [110, 66];
    c.save();
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(baseX, baseY);
    c.quadraticCurveTo(x - 4 - 8 * clamp((48 - y) / 28), y + (baseY - y) * 0.73, x, y);
    c.strokeStyle = gradient(
      c,
      [x - 10, y, baseX + 4, baseY],
      ["#e3c7a7", "#fff6ed", "#fff9ef", "#e1ccbb", "#ae9079"],
    );
    c.lineWidth = k * 16.3;
    c.shadowColor = "#5a2b1336";
    c.shadowOffsetX = 2;
    c.shadowBlur = 8;
    c.stroke();
    c.shadowColor = "transparent";
    c.lineWidth = k * 9.3;
    c.strokeStyle = gradient(c, [x - 9, y, x + 11, y + 2], ["#fcf5e734", "#fff6e898", "#fff0d900"]);
    c.stroke();
    c.shadowColor = "#431f0b45";
    c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    paw(x, y, turn, side, k);
    c.restore();
  }

  function goldDust(t: number) {
    for (const hit of HITS[scene] ?? []) {
      const d = (t - hit) / 0.62;
      if (d <= 0 || d > 1) continue;
      const [x, y] = sample(HATS[scene] ?? [], hit);
      for (let j = 0; j < 12; j++) {
        const a = j * 2.4;
        const far = 19 + (27 + (j % 4) * 7) * (1 - (1 - d) ** 3);
        sparkle(
          c,
          x + Math.cos(a) * far,
          y - 15 + Math.sin(a) * far * 0.78 + 23 * d * d,
          (1.7 + (j % 4)) * Math.sin(Math.PI * Math.sqrt(d)),
          j % 3 ? "#e4a32a" : "#ffc955",
        );
      }
    }
  }

  function partyHat(x: number, y: number, turn: number, elapsed: number) {
    const margin = (16 * 70) / cone.width;
    c.save();
    c.translate(x, y + 3 / resolution);
    c.rotate(turn * D);
    c.drawImage(shade, -35 - margin, -65 - margin, 70 + 2 * margin, 70 + 2 * margin);
    c.restore();
    c.save();
    c.translate(x, y);
    c.rotate(turn * D);
    c.drawImage(cone, -35, -65, 70, 70);
    if (!still) {
      const sheen = (0.5 + 0.5 * Math.cos(clock * 0.00143 + turn * 0.043)) ** 9;
      if (sheen > 0.08) sparkle(c, 7, -2.3, 2.95 * sheen, "#fff2c1");
    }
    c.translate(0, -59);
    if (still) swing = swinging = 0;
    else {
      // fixed small steps keep the spring steady on fast screens and after a missed frame
      const steps = Math.max(1, Math.ceil(elapsed / 7));
      const dt = elapsed / 1000 / steps;
      swing -= clamp((turn - lastTurn) * 0.57, -21, 21);
      for (let n = 0; n < steps; n++) {
        swinging += (-344 * swing - 24 * swinging) * dt;
        swing = clamp(swing + swinging * dt, -23, 23);
      }
    }
    lastTurn = turn;
    c.rotate((-9 + swing + (still ? 0 : 3.8 * Math.sin(clock * 0.0036))) * D);
    c.drawImage(tuft, -10.7, -16, 21.4, 21.4);
    if (!still) sparkle(c, -4, -10, 4.6 * Math.max(0, Math.sin(clock * 0.003)) ** 12, "#fffbea");
    c.restore();
  }

  function draw(now: number) {
    const elapsed = clamp(now - clock, 0, 60);
    clock = now;
    const t = began === undefined ? undefined : offset + Math.max(0, (now - began) / 1110);
    const time = t !== undefined && still ? 0.82 : t; // with reduced motion one pose stands for the scene
    const playing = time !== undefined;
    const moving = playing && !still;
    const damp = 1 - Math.exp(-elapsed / 74);
    const hides = covered && !still;
    conceal += ((hides ? 1 : 0) - conceal) * (1 - Math.exp(-elapsed / (hides ? 54 : 142)));
    if (!hides && conceal < 0.002) conceal = 0;
    hover += ((hot ? 1 : 0) - hover) * damp;
    leaning += (lean - leaning) * damp;

    const idle = still
      ? RESTING[2]
      : RESTING[2] + Math.sin(now * 0.0019) * 1.15 - 5 * hover + leaning + pull;
    let [hx, hy, turn] = moving ? sample(HATS[scene] ?? [], time) : [RESTING[0], RESTING[1], idle];
    if (moving) {
      const ease = smooth(clamp((time - offset) / 0.265));
      turn = from.turn + (turn - from.turn) * ease;
      hx = from.x + (hx - from.x) * ease;
      hy = from.y + (hy - from.y) * ease;
      turn += (idle - turn) * smooth(clamp((time - 2.92) / 0.36));
    }
    const teased = grabbed && !resume && !still && pull > 2 && !playing; // pulled far enough to see who holds it
    const bridge =
      resume && !still ? (moving ? Math.max(0, 1 - (time - offset) / 0.255) : grabbed ? 1 : 0) : 0;
    const mix = smooth(bridge);
    const peek = still ? undefined : curiosity.update(now, !playing && !grabbed, hides);
    turn += peek?.nudge ?? 0;
    if (!playing && resume && bridge) turn += resume.nudge;
    if (!playing) hat = { x: hx, y: hy, turn };
    if (playing && conceal > 0) {
      // fireworks break into a scene: the hat goes back to its corner
      turn += (idle - turn) * conceal;
      hx += (RESTING[0] - hx) * conceal;
      hy += (RESTING[1] - hy) * conceal;
    }

    c.setTransform(resolution, 0, 0, resolution, 0, ABOVE * resolution);
    c.clearRect(0, -ABOVE, WIDTH, HEIGHT);
    if (playing || teased || bridge || peek) {
      const tick = teased ? Math.min(0.38, pull * 0.012) : (time ?? 0);
      const shown = playing ? scene : upNext;
      let [x, y, k] = sample(HEADS[shown] ?? [], tick);
      let pose = faceAt(shown, tick);
      let opacity =
        still || bridge ? 1 : Math.min(1, tick / 0.24, Math.max(0, (3.27 - tick) / 0.22));
      if (peek) {
        ({ x, y, k } = peek);
        pose = [...peek.pose];
        opacity = Math.min(1, peek.out * 3);
      } else if (resume && bridge) {
        x += (resume.x - x) * mix;
        y += (resume.y - y) * mix;
        k += (resume.k - k) * mix;
        const { pose: before } = resume;
        pose = pose.map((v, i) => v + ((before[i] ?? 0) - v) * mix) as Pose;
      }
      // both ears close to the head until there is room beside the portrait
      const room = clamp((x - 59) / 54);
      pose[2] *= 0.22 + 0.78 * room;
      if (!still) opacity *= room * (2 - room);
      head(x, y, k, pose, opacity);
      if (!peek && !teased) {
        const [ax, ay, size] = still ? [95, 74, 0.83] : sample(HOLD, tick);
        c.save();
        c.globalAlpha = 1 - conceal;
        c.shadowColor = "#2d170d66";
        c.shadowBlur = 7;
        c.shadowOffsetY = 3;
        paw(ax, ay, -62, 19, size * (1 - mix));
        c.restore();
      }
    }
    partyHat(hx, hy, turn, elapsed);
    if (moving) {
      c.save();
      c.globalAlpha = 1 - conceal;
      arm(time);
      goldDust(time);
      c.restore();
    }
    if (playing && ((t ?? 0) > (still ? 1.28 : LENGTH) || (hides && conceal > 0.988))) {
      began = resume = undefined;
    }
  }

  return {
    draw,
    look: curiosity.look,
    set still(on: boolean) {
      still = on;
    },
    set covered(on: boolean) {
      covered = on;
    },
    set hot(on: boolean) {
      hot = on;
      if (!on) lean = 0;
    },
    set lean(degrees: number) {
      if (began === undefined) lean = degrees;
    },
    /** A finger takes the hat. */
    grab() {
      if (began !== undefined || (covered && !still)) return;
      resume = curiosity.peek && curiosity.peek.out >= 0.14 ? curiosity.peek : undefined;
      grabbed = true;
      pull = 0;
    },
    pull(dx: number, dy: number) {
      if (grabbed) pull = clamp((dx + 0.42 * dy) * 0.72, -17, 36);
    },
    letGo() {
      grabbed = false;
      if (began !== undefined) return;
      resume = undefined;
      pull = lean = 0;
    },
    /** The cat comes and fixes the hat; the next scene each time. */
    play(now: number) {
      if (began !== undefined || (covered && !still)) return;
      resume ??= curiosity.peek;
      from = hat;
      offset = still
        ? 0
        : Math.max((resume?.out ?? 0) > 0.23 ? 0.46 : 0, Math.min(0.38, pull * 0.012));
      pull = lean = 0;
      grabbed = false;
      scene = upNext;
      upNext = (upNext + 1) % HATS.length;
      began = now;
    },
    /** Something moves that wants every frame. */
    get lively() {
      return (
        began !== undefined ||
        grabbed ||
        !!curiosity.peek ||
        hot ||
        (conceal > 0 && conceal < 0.995)
      );
    },
    /** Nothing of it can be seen under the night. */
    get hidden() {
      return covered && conceal >= 0.995;
    },
  };
}
