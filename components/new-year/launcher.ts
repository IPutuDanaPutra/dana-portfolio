import { coverPage } from "@/components/over-page";
import { nameAtPointer } from "@/components/pointer-name";
import type { Origin } from "./fireworks";
import type { SkyMessage, SkyNews } from "./sky.worker";

const SLEEP = 30_000; // ms without a movement of the visitor: the fuse goes down to an ember
const PATIENCE = 3300; // ms a tube that was called on a narrow page waits before it goes back

const DAYLIGHT = "#ffffff"; // themeColor in app/layout.tsx
const DAY = [255, 255, 255];
const NIGHT = [1, 5, 23];
const EDGE = 12; // px the sky stays clear of the screen's upper and lower edge on touch screens

const markup = `<canvas class="sky" aria-hidden="true"></canvas>
<button type="button"><span class="arm"><canvas class="wick" aria-hidden="true"></canvas><canvas class="surface" aria-hidden="true"></canvas><i class="tip"></i><i class="base"></i></span></button>
<span class="status" role="status"></span>`;

/** The Roman candle at the right edge of every page: a press lights its fuse and sends one up, a longer press takes aim, a
 *  push to the right puts it away. This is the hand (pointer, keyboard, pose); `sky.worker.ts` draws. Returns the
 *  removal. */
export function mountLauncher() {
  const host = document.createElement("dana-new-year");
  const root = host.attachShadow({ mode: "open" });
  const cleanup = new AbortController();
  const { signal } = cleanup;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("./launcher.css", import.meta.url).href;
  const worker = new Worker(new URL("./sky.worker.ts", import.meta.url));
  let ready = false;
  // the hand comes when it is dressed and drawn, never piece by piece
  void Promise.all([
    new Promise((done) => (link.onload = done)),
    new Promise<void>((done) => {
      worker.onmessage = ({ data }: MessageEvent<SkyNews>) => {
        if (data === "ready") done();
      };
    }),
  ]).then(() => {
    if (signal.aborted) return;
    ready = true;
    host.hidden = false;
    start(host, root, worker, signal);
  });
  root.innerHTML = markup;
  root.prepend(link);
  host.hidden = true;
  document.body.append(host);

  const canvas = (name: string, size?: number) => {
    const el = root.querySelector<HTMLCanvasElement>(`.${name}`) as HTMLCanvasElement;
    if (size) el.width = el.height = size;
    return el.transferControlToOffscreen();
  };
  const sky = canvas("sky");
  const surface = canvas(
    "surface",
    Math.min(650, Math.max(420, Math.ceil(260 * devicePixelRatio))),
  );
  const wick = canvas("wick", 396);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  worker.postMessage({ do: "start", sky, surface, wick, still } satisfies SkyMessage, [
    sky,
    surface,
    wick,
  ]);

  return () => {
    cleanup.abort();
    worker.terminate();
    if (ready) coverPage(host, false);
    host.remove();
  };
}

function start(host: HTMLElement, root: ShadowRoot, worker: Worker, signal: AbortSignal) {
  const $ = (selector: string) => root.querySelector(selector) as HTMLElement;
  const button = $("button") as HTMLButtonElement;
  const arm = $(".arm");
  const tip = $(".tip");
  const base = $(".base");
  const sky = $(".sky");
  const status = $(".status");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  // no room for the hand beside the column
  const compact = matchMedia("(max-width: 1060px), (max-height: 520px)");
  const send = (message: SkyMessage) => worker.postMessage(message);

  // On a touch screen the page itself goes dark instead of being covered: iOS 26 Safari carries the page on under its
  // toolbar and behind the clock, but cuts everything fixed off above and below them, so a dark cover ended in two white bars.
  const touch = matchMedia("(pointer: coarse)");
  let level = 0; // of the night, 0 to 1

  let press: { x: number; y: number; id: number; aiming: boolean; push: boolean } | undefined;
  let angle = 0;
  let rest = 0; // the angle a press starts from
  let away = false;
  let manual = false; // put away by the visitor
  let called = false; // brought out on a narrow page, over the content, for a moment
  let hover = false;
  let keys = false; // aimed with the arrow keys
  let aimed = false;
  let pivot = scrollY;
  let hold = 0;
  let returning = 0;
  let leaving = 0;
  let tracking = 0;
  let asleep = 0;
  let awake = true;
  let breath: Animation | undefined;
  let kick: Animation | undefined;

  // ---- the hand

  function breathe() {
    breath?.cancel();
    if (reduce.matches) return;
    const sway = [-0.9, 1.75, 0.15, -1.95, -0.6, 2.4, 0.92, -0.9];
    const when = [0, 0.19, 0.32, 0.424, 0.5, 0.68, 0.79, 1];
    breath = arm.animate(
      sway.map((v, i) => ({ rotate: `${v}deg`, easing: "ease-in-out", offset: when[i] })),
      { duration: 8950, iterations: Infinity },
    );
    if (!awake) breath.pause();
  }
  function pose(degrees: number, quick = false) {
    angle = Math.min(24, Math.max(-17, degrees));
    arm.style.transitionDuration = reduce.matches ? "0ms" : quick ? "78ms" : "380ms";
    arm.style.setProperty("--tilt", `${angle}deg`);
  }
  function origin(): Origin {
    const p = tip.getBoundingClientRect();
    const q = base.getBoundingClientRect();
    return {
      x: p.left,
      y: p.top,
      dir: Math.atan2(p.top - q.top, p.left - q.left),
      tilt: angle,
      still: reduce.matches,
    };
  }
  function mood() {
    const glow = !away ? 1 : compact.matches ? 0 : 0.5;
    send({ do: "mood", glow, awake: awake && !document.hidden, still: reduce.matches });
    if (awake && !press && !keys) breath?.play();
    else breath?.pause();
  }
  function stir() {
    clearTimeout(asleep);
    asleep = window.setTimeout(() => {
      awake = false;
      mood();
    }, SLEEP);
    if (awake) return;
    awake = true;
    mood();
  }

  // ---- out, or put away

  function dock(hide: boolean) {
    if (press) return;
    clearTimeout(returning);
    returning = 0;
    if (hide) {
      called = false;
      send({ do: "reset" });
      kick?.cancel();
    } else manual = false;
    away = hide;
    button.classList.toggle("away", hide);
    button.setAttribute("aria-label", hide ? "Show the Roman candle" : "Launch a firework");
    send({ do: "aim", origin: null });
    keys = false;
    pose(0);
    mood();
    patience();
  }
  function patience() {
    clearTimeout(leaving);
    if (!called || press) return;
    leaving = window.setTimeout(() => {
      if (button.matches(":focus-visible")) return;
      called = false;
      settle();
    }, PATIENCE);
  }
  /** Beside the column the hand is always there. On a narrow page it would hold its tube over the content (nothing on this
   *  site may), so there it is out only below the footer, or for a moment when it is called. */
  function settle() {
    if (press) return;
    if (Math.abs(scrollY - pivot) > 14) {
      pivot = scrollY;
      called = false;
    }
    const landed = document.documentElement.scrollHeight - innerHeight - scrollY < 28;
    const hide = manual || (compact.matches && !landed && !called);
    if (hide !== away) dock(hide);
  }

  // ---- aiming and firing

  function track() {
    cancelAnimationFrame(tracking);
    if ((!press?.aiming && !keys) || press?.push || away || signal.aborted) return;
    send({ do: "aim", origin: origin() });
    tracking = requestAnimationFrame(track);
  }
  function aim() {
    if (!press || away) return;
    press.aiming = true;
    breath?.pause();
    track();
  }
  function release(linger = false) {
    cancelAnimationFrame(tracking);
    clearTimeout(hold);
    clearTimeout(returning);
    returning = 0;
    press = undefined;
    keys = false;
    send({ do: "aim", origin: null });
    button.classList.remove("pressed");
    const back = () => {
      returning = 0;
      pose(hover && !away ? 1.15 : 0);
    };
    if (linger && !reduce.matches) returning = window.setTimeout(back, 535);
    else back();
    mood();
    patience();
  }
  function light() {
    aimed = !!press?.aiming || keys;
    release(true);
    send({ do: "ignite" });
  }
  function fire() {
    if (away) return;
    send({ do: "launch", origin: origin(), aimed });
    if (reduce.matches) return;
    const { translate } = getComputedStyle(arm);
    kick?.cancel();
    kick = arm.animate(
      [
        { translate: translate === "none" ? "0 0" : translate },
        { translate: "1.1% 1.5%", offset: 0.102 },
        { translate: "-.23% -.31%", offset: 0.42 },
        { translate: ".07% .09%", offset: 0.7 },
        { translate: "0 0" },
      ],
      { duration: 438, easing: "ease-in-out" },
    );
  }
  function fallNight() {
    const color = `rgb(${DAY.map((v, i) => Math.round(v + ((NIGHT[i] ?? 0) - v) * level)).join(" ")})`;
    // the bars of other browsers; looked up anew, because another page brings its own
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (theme) theme.content = level ? color : DAYLIGHT;
    if (!touch.matches && !document.body.style.backgroundColor) return;
    // both: beyond the end of a page and behind the clock Safari shows the root's colour
    for (const { style } of [document.documentElement, document.body])
      style.backgroundColor = level ? color : "";
    for (const el of document.body.children)
      if (el !== host && el instanceof HTMLElement)
        el.style.opacity = level ? String(1 - level) : "";
  }
  worker.onmessage = ({ data }: MessageEvent<SkyNews>) => {
    if (data === "fire") fire();
    else if (typeof data !== "object") return;
    else if ("said" in data) status.textContent = data.said;
    else if ("night" in data) {
      level = data.night;
      fallNight();
    } else {
      sky.classList.toggle("lit", data.lit);
      coverPage(host, data.lit);
    }
  };

  // ---- pointer and keyboard

  const on = <K extends keyof HTMLElementEventMap>(
    type: K,
    listen: (e: HTMLElementEventMap[K]) => void,
  ) => button.addEventListener(type, listen, { signal });
  const forgetName = nameAtPointer(host, button, () =>
    away ? "Show the Roman candle" : "Launch a firework",
  );
  on("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || returning || press || away || keys) return;
    hover = true;
    pose(1.15);
    clearTimeout(leaving);
  });
  on("pointerleave", () => {
    hover = false;
    if (returning || press || keys) return;
    pose(0);
    patience();
  });
  on("pointerdown", (e) => {
    if (press || !e.isPrimary || e.button !== 0) return;
    button.setPointerCapture(e.pointerId);
    forgetName();
    clearTimeout(leaving);
    press = { x: e.clientX, y: e.clientY, id: e.pointerId, aiming: false, push: false };
    if (away) return;
    rest = returning ? 0 : angle;
    clearTimeout(returning);
    returning = 0;
    button.classList.add("pressed");
    pose(rest + 1.3);
    hold = window.setTimeout(aim, 240);
  });
  on("pointermove", (e) => {
    if (press?.id !== e.pointerId || away) return;
    const dx = e.clientX - press.x;
    const dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) < 5 && !press.aiming) return;
    clearTimeout(hold);
    press.push = dx > 42 && dx > Math.abs(dy) * 2.3;
    if (press.push) return send({ do: "aim", origin: null });
    pose(rest + (dx * 0.78 - dy) * 0.27, true);
    aim();
  });
  const put = () => {
    release();
    manual = true;
    dock(true);
  };
  const call = () => {
    release();
    manual = false;
    called = true;
    dock(false);
  };
  on("pointerup", (e) => {
    if (press?.id !== e.pointerId) return;
    if (away) call();
    else if (press.push) put();
    else light();
  });
  on("pointercancel", () => release());
  on("lostpointercapture", (e) => {
    if (press?.id === e.pointerId) release();
  });
  on("click", (e) => {
    if (e.detail || press) return; // the pointer has been answered already
    if (away) call();
    else light();
  });
  on("keydown", (e) => {
    if (e.key === "Escape") return put();
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    forgetName();
    if (away) return call();
    clearTimeout(returning);
    returning = 0;
    keys = true;
    breath?.pause();
    pose(angle + (e.key === "ArrowRight" || e.key === "ArrowUp" ? 4 : -4), true);
    track();
  });
  on("blur", () => {
    if (!press) release();
  });

  // ---- the page around it

  const measure = () => {
    sky.classList.toggle("bare", touch.matches);
    send({
      do: "resize",
      width: innerWidth,
      height: innerHeight,
      density: devicePixelRatio,
      edge: touch.matches ? EDGE : 0,
      hand: button.clientWidth,
    });
    if (keys || press) release();
    settle();
  };
  const passive = { signal, passive: true };
  addEventListener("resize", measure, passive);
  addEventListener("scroll", settle, passive);
  addEventListener("blur", () => release(), passive);
  for (const type of ["scroll", "pointermove", "pointerdown", "keydown"])
    addEventListener(type, stir, passive);
  document.addEventListener("visibilitychange", mood, { signal });
  compact.addEventListener("change", settle, { signal });
  reduce.addEventListener("change", () => (breathe(), mood()), { signal });
  const turned = new ResizeObserver(settle); // another page has another height
  turned.observe(document.body);
  const arrived = new MutationObserver(() => level && fallNight()); // a page that comes in the night is dark too
  arrived.observe(document.body, { childList: true });
  signal.addEventListener("abort", () => {
    level = 0;
    fallNight();
    arrived.disconnect();
    turned.disconnect();
    cancelAnimationFrame(tracking);
    for (const timer of [hold, returning, leaving, asleep]) clearTimeout(timer);
  });

  breathe();
  dock(compact.matches);
  measure();
  stir();
}
