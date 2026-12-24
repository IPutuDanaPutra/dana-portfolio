import { createHat } from "./hat";

/** Draws the hat away from the page's main thread, where drawing the felt 24 times a second would cost every scroll and
 *  click its share. `blow`: it sways in the wind; `calm`: it comes to rest and sleeps; `stop`: it freezes as it is. */
export type HatMood = "blow" | "calm" | "stop";
export type HatMessage = { canvas?: OffscreenCanvas; mood: HatMood };

const FRAME = 42; // ms

let paint: ((flex: number, lag: number) => void) | undefined;
let mood: HatMood = "stop";
let timer = 0;
let flex = 0;
let flexSpeed = 0;
let tail = 0;
let tailSpeed = 0;
let drawn = [0, 0] as [number, number];

function tick() {
  timer = 0;
  if (mood === "stop") return;
  const time = performance.now() / 1000;
  const air =
    mood === "blow"
      ? 0.48 * Math.sin(time * 1.69) +
        0.21 * Math.sin(time * 2.85 + 0.8) +
        0.26 * Math.sin(time * 0.85)
      : 0;
  const steps = 6;
  const d = FRAME / 1000 / steps;
  for (let i = 0; i < steps; i++) {
    flexSpeed += ((air * 0.135 - flex) * 54 - 9 * flexSpeed) * d;
    tailSpeed += ((-air * 0.29 - tail) * 32 + flexSpeed * 2.7 - 6 * tailSpeed) * d;
    flex = Math.max(-0.145, Math.min(0.21, flex + flexSpeed * d));
    tail = Math.max(-0.56, Math.min(0.53, tail + tailSpeed * d));
  }
  if (Math.abs(flex - drawn[0]) + Math.abs(tail - drawn[1]) > 0.004) {
    paint?.(flex, tail);
    drawn = [flex, tail];
  } else if (mood === "calm" && Math.abs(flexSpeed) + Math.abs(tailSpeed) < 0.004) return; // at rest
  timer = self.setTimeout(tick, FRAME);
}

self.onmessage = ({ data }: MessageEvent<HatMessage>) => {
  if (data.canvas) {
    paint = createHat(data.canvas);
    paint(0, 0);
    self.postMessage("ready");
  }
  mood = data.mood;
  if (!timer) tick();
};
