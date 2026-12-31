import { createFireworks, type Origin } from "./fireworks";
import { picture } from "./picture";
import { createTorch } from "./torch";

/** Draws the hand, its fuse and the sky away from the page's main thread, all three in one frame, so the light on the
 *  glove, the sparks and the bloom never drift apart. */
export type SkyMessage =
  | {
      do: "start";
      sky: OffscreenCanvas;
      surface: OffscreenCanvas;
      wick: OffscreenCanvas;
      still: boolean;
    }
  | { do: "resize"; width: number; height: number; density: number; edge: number; hand: number }
  | { do: "aim"; origin: Origin | null }
  /** light the fuse; when it has burned down the page hears "fire" and answers with "launch" */
  | { do: "ignite" }
  | { do: "launch"; origin: Origin; aimed: boolean }
  | { do: "reset" }
  /** how much the fuse burns: 1 throws sparks, 0 is an ember. `awake` false: it goes down to the ember and all rests */
  | { do: "mood"; glow: number; awake: boolean; still: boolean };
export type SkyNews = "ready" | "fire" | { said: string } | { lit: boolean } | { night: number };

const tell = (news: SkyNews) => self.postMessage(news);
const clamp = (x: number) => Math.max(0, Math.min(1, x));

let fireworks: ReturnType<typeof createFireworks> | undefined;
let torch: ReturnType<typeof createTorch> | undefined;
let hand = 220;
let still = false;
let glow = 0;
let wanted = 0;
let awake = true;
let aiming = false;
let jobs = 0; // shots in the queue
let lighted = 0; // when the fuse of the first of them was lit
let shot = -1e5; // when the last one left
let painted = false; // the hand shows some light and has to be painted again
// Safari now and then drops the first pictures of a canvas, and one that is painted once stays empty. So the hand is
// painted anew every half second while anything is drawn, and drawing goes on for a while after each change of the page.
let handAt = -1e5;
let settling = 0;
let lit = false;
let dark = 0;
let frame = 0;
let before = 0;
const began = performance.now();

function draw(now: number) {
  frame = 0;
  if (!fireworks || !torch) return;
  const busy = jobs > 0 || aiming || fireworks.active || now - shot < 700;
  // a lone fuse is as lively at 30 pictures a second as at 60, for half the work
  if (!busy && glow === wanted && now - before < 30) return next();
  const passed = Math.min(60, now - before);
  before = now;

  let level = jobs ? clamp((now - lighted) / (jobs > 1 ? 158 : 268)) : 0;
  if (jobs && (level >= 1 || still)) {
    jobs--;
    lighted = shot = now;
    level = 0;
    tell("fire");
  }
  const age = (now - shot) / 1000;
  const { dark: shade, color, shine } = fireworks.light(now);
  const flash = still ? 0 : clamp(1 - age / 0.37) ** 1.6;
  const power = flash + 0.39 * level ** 2;
  const light = !!(shade || power || shine);
  if (light || painted || now - handAt > 500) {
    torch.paintHand(shade, power, color, shine);
    handAt = now;
  }
  painted = light;

  glow += (wanted - glow) * (1 - Math.exp(-passed / 160));
  if (Math.abs(wanted - glow) < 0.01) glow = wanted;
  torch.paintFuse({
    t: still ? 0.273 : (now - began) / 1000,
    left: jobs ? level ** 1.33 : clamp(1 - (age - 0.06) / 0.35),
    heat: Math.max(level, flash),
    still,
    aiming,
    width: hand,
    glow,
  });
  if (fireworks.active) fireworks.draw(now);
  if (fireworks.darkness !== dark) tell({ night: (dark = fireworks.darkness) });
  if (fireworks.active !== lit) tell({ lit: (lit = fireworks.active) });

  if (
    busy ||
    fireworks.active ||
    glow !== wanted ||
    (awake && glow > 0 && !still) ||
    now < settling
  )
    next();
}
function next() {
  frame ||= requestAnimationFrame(draw);
}

self.onmessage = async ({ data }: MessageEvent<SkyMessage>) => {
  switch (data.do) {
    case "start": {
      still = data.still;
      fireworks = createFireworks(data.sky);
      const [candle, spill, flare] = await Promise.all(
        ["roman-candle", "roman-candle-sky-light", "roman-candle-flash"].map(picture),
      );
      if (!candle || !spill || !flare) return;
      torch = createTorch(data.surface, data.wick, { candle, spill, flare });
      tell("ready");
      break;
    }
    case "resize":
      hand = data.hand;
      fireworks?.resize(data.width, data.height, data.density, data.edge);

      break;
    case "aim":
      aiming = !!data.origin;
      fireworks?.aim(data.origin);
      break;
    case "ignite":
      if (!jobs++) lighted = performance.now();
      break;
    case "launch":
      if (fireworks) tell({ said: fireworks.launch(data.origin, data.aimed, performance.now()) });
      break;
    case "reset":
      jobs = 0;
      shot = -1e5;
      painted = true;
      break;
    case "mood":
      ({ awake, still } = data);
      wanted = awake ? data.glow : 0;
      break;
  }
  if (data.do === "start" || data.do === "resize" || data.do === "mood")
    settling = performance.now() + 3000;
  next();
};
