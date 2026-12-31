import { createCat } from "./cat";
import { picture } from "./picture";

/** Draws the hat and the cat away from the page's main thread: the head is a mesh of 6,400 triangles, painted in every
 *  frame in which the cat is out. */
export type CatMessage =
  | { do: "start"; canvas: OffscreenCanvas }
  /** `run`: it can be seen; `awake` false: it finishes what it does and rests */
  | { do: "mood"; run: boolean; awake: boolean; covered: boolean; still: boolean }
  | { do: "look"; at?: { x: number; y: number } }
  | { do: "hover"; on: boolean }
  | { do: "lean"; degrees: number }
  | { do: "grab" | "letGo" | "play" }
  | { do: "pull"; dx: number; dy: number };

let cat: ReturnType<typeof createCat> | undefined;
let mood = { run: true, awake: true, covered: false, still: false };
let frame = 0;
let before = 0;
let settling = 0; // drawn for a while after each change of the page, see sky.worker.ts

function draw(now: number) {
  frame = 0;
  if (!cat || !mood.run) return;
  // the hat only sways a little at rest: half the frames are plenty
  if (!cat.lively && now - before < 30) return next();
  before = now;
  cat.draw(now);
  if (cat.lively || (mood.awake && !mood.still && !cat.hidden) || now < settling) next();
}
function next() {
  frame ||= requestAnimationFrame(draw);
}

self.onmessage = async ({ data }: MessageEvent<CatMessage>) => {
  if (data.do === "start") {
    const [hat, pompom, paws, coat, features] = await Promise.all(
      ["party-hat", "party-hat-pompom", "cat-paws", "cat-coat", "cat-features"].map(picture),
    );
    if (!hat || !pompom || !paws || !coat || !features) return;
    cat = createCat(data.canvas, { hat, pompom, paws, coat, features }, performance.now());
    cat.still = mood.still;
    cat.covered = mood.covered;
    cat.draw(performance.now());
    self.postMessage("ready");
  } else if (data.do === "mood") {
    mood = data;
    if (cat) {
      cat.still = data.still;
      cat.covered = data.covered;
    }
  } else if (data.do === "look") cat?.look(data.at, performance.now());
  else if (data.do === "pull") cat?.pull(data.dx, data.dy);
  else if (cat && data.do === "hover") cat.hot = data.on;
  else if (cat && data.do === "lean") cat.lean = data.degrees;
  else if (data.do === "grab") cat?.grab();
  else if (data.do === "letGo") cat?.letGo();
  else if (data.do === "play") cat?.play(performance.now());
  if (data.do === "start" || data.do === "mood") settling = performance.now() + 3000;
  next();
};
