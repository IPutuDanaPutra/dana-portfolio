import { createSnow } from "./snow";

/** The rail on the wall. The box slides along it, out of the way to the right, until only its door and seal look out;
 *  the arm under it folds and at the end of the way the bracket slides into its pocket. The movement is a critically
 *  damped spring that a finger can take over at any moment. Every frame writes to the five moving pieces themselves, not
 *  to a custom property above them, which would restyle the whole box. */
export function createRunner({
  find,
  reduce,
  narrow,
  snowy,
  signal,
}: {
  find: (selector: string) => HTMLElement;
  reduce: MediaQueryList;
  narrow: MediaQueryList;
  snowy: boolean;
  signal: AbortSignal;
}) {
  const wall = find("#wall");
  const carriage = find("#carriage");
  const base = find(".carriage-base");
  const piston = find(".piston");
  const channel = find(".channel");
  const box = find("#mailDock");
  const halo = find(".halo");
  const snow = snowy ? createSnow(find(".fall") as HTMLCanvasElement, wall) : undefined;

  let goal = 0; // 0 is out, 1 is put away
  let travel = 1;
  let speed = 0;
  let held = false;
  let frame = 0;
  let before = 0;
  let size = 1;
  let margin = 0;
  let thick = 5;
  let way = 1; // px from out to away

  /** `grown`: everything is drawn this many times larger (`grow`, controller.ts). */
  let grown = 1;
  function draw() {
    const span = size * 0.525 + margin - thick * 0.75;
    const drop = size * 0.155 - thick * 0.51;
    const reach = span * (1 - travel) + Math.min(span, size * 0.105) * travel;
    const pocket = Math.max(0, (travel - 0.58) / 0.42);
    const slide = `translateX(${way * travel}px)`;
    piston.style.width = `${Math.hypot(reach, drop) * grown}px`;
    piston.style.transform = `translateY(-50%) rotate(${Math.atan2(drop, reach)}rad)`;
    base.style.transform = `translateX(${pocket * pocket * (size * 0.31 + margin)}px)`;
    channel.style.transform = box.style.transform = slide;
    halo.style.opacity = String(1 - travel);
  }
  function rest() {
    cancelAnimationFrame(frame);
    frame = speed = 0;
    travel = goal;
    draw();
  }
  function advance(now: number) {
    frame = 0;
    if (reduce.matches) return rest();
    const from = travel;
    let left = Math.min(0.145, (now - before) / 1000);
    before = now;
    while (left > 0) {
      const dt = Math.min(left, 1 / 240);
      left -= dt;
      const stiff = held ? 49 : 12.6;
      speed += (stiff * stiff * (goal - travel) - 2 * stiff * speed) * dt;
      travel += speed * dt;
      if (travel < 0 || travel > 1) {
        travel = Math.min(1, Math.max(0, travel));
        speed = 0;
      }
    }
    snow?.shed(travel - from, way * travel, speed);
    if (Math.abs(travel - goal) < 0.00025 && Math.abs(speed) < 0.004) return rest();
    draw();
    frame = requestAnimationFrame(advance);
  }

  const measure = () => {
    size = carriage.offsetWidth;
    margin = wall.offsetWidth - size;
    // away, the door looks out by a quarter; on a narrow page by 22px, which stays in the empty margin beside the text
    way = narrow.matches ? size * 1.119 - 22 : size * 0.855;
    thick = Math.min(9, Math.max(5, size * 0.05));
    snow?.resize(size, margin);
    draw();
  };
  const sized = new ResizeObserver(measure);
  measure();
  sized.observe(wall);
  signal.addEventListener("abort", () => {
    sized.disconnect();
    cancelAnimationFrame(frame);
    snow?.stop();
  });

  return {
    /** Slides toward 0 (out) or 1 (away). */
    to(place: number, { instant = false, byHand = false } = {}) {
      goal = place;
      held = byHand;
      if (instant || reduce.matches) return rest();
      if (!frame && travel !== goal) {
        before = performance.now();
        frame = requestAnimationFrame(advance);
      }
    },
    get travel() {
      return travel;
    },
    /** Out, and not moving. */
    get ready() {
      return !frame && travel === 0;
    },
    get way() {
      return way;
    },
    get dimensions() {
      return { size, margin, thick };
    },
    grow(times: number) {
      grown = times;
      draw();
    },
  };
}
