import type { Letter } from "@/lib/mailbox";
import { hangGarlands } from "./garland";
import { boxPicture, picture } from "./pictures";
import { createRunner } from "./runner";

/** Where the letter is: in the box ("profile", the page is free), flying out, on the desk, being opened, being read,
 *  being folded, flying back. */
type Scene = "profile" | "dispatch" | "desk" | "opening" | "reading" | "closing" | "return";
type Rect = Pick<DOMRect, "left" | "top" | "width" | "height">;
type Spot = { cx: number; cy: number; width: number; height: number };

const EASE = "cubic-bezier(.22,.75,.23,1)";
/** The door leans on the photo's perspective: its third column is the projected depth of the box. */
const PROJECTION = "matrix3d(1,.043,0,0,0,1,0,0,-.75,.155,1,0,0,0,0,1) ";
/** How far the paper slides out (% of its height): its lower edge then just meets the mouth of the envelope. */
const EXTENSION = -101;
const FLAP: Keyframe[] = [
  { transform: "perspective(1350px) rotateX(0deg)", zIndex: 6 },
  { transform: "perspective(1350px) rotateX(89deg)", zIndex: 6, offset: 0.49 },
  { transform: "perspective(1350px) rotateX(91deg)", zIndex: 1, offset: 0.51 },
  { transform: "perspective(1350px) rotateX(179.8deg)", zIndex: 1 },
];

const recall = (store: () => Storage, key: string) => {
  try {
    return store().getItem(key) === "1";
  } catch {
    return false; // storage is blocked: the letter is simply new every time
  }
};
const remember = (store: () => Storage, key: string, on: boolean) => {
  try {
    store().setItem(key, on ? "1" : "0");
  } catch {}
};

/** Brings the markup to life: the box and its door, the envelope's flight, the wax, the three folds of the letter, and
 *  all of it backwards. Every movement is a Web Animation on transform or opacity. Returns the cleanup. */
export function start({
  root,
  letter: mail,
  lockPage,
  signal,
}: {
  root: ShadowRoot;
  letter: Letter;
  lockPage: (hold: "none" | "rest" | "inert") => void;
  signal: AbortSignal;
}) {
  const $ = <T extends Element = HTMLElement>(selector: string) => {
    const el = root.querySelector<T>(selector);
    if (!el) throw new Error(`Mailbox markup has no ${selector}`);
    return el;
  };

  const host = root.host as HTMLElement;
  const surface = $("#surface");
  const dock = $("#mailDock");
  const mailbox = $<HTMLButtonElement>("#mailbox");
  const carriage = $("#carriage");
  const assembly = $("#assembly");
  const toggle = $<HTMLButtonElement>("#toggle");
  const parcel = $<SVGElement>(".parcel");
  const door = $(".lid");
  const desk = $("#desk");
  const stage = $(".stage");
  const object = $(".object");
  const envelope = $<HTMLButtonElement>("#envelope");
  const turn = $(".turn");
  const cue = $<HTMLButtonElement>("#cue");
  const flip = $<HTMLButtonElement>("#flip");
  const flipLabel = $("#flip .label");
  const insert = $(".insert");
  const dialog = $<HTMLDialogElement>("dialog");
  const scrollArea = $(".scroll");
  const sheet = $("article");
  const first = $(".first");
  const middle = $(".middle");
  const last = $(".last");

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const landscape = matchMedia("(orientation: landscape) and (max-height: 540px)");
  const narrow = matchMedia("(max-width: 920px)");
  const readKey = `dana.mail.read.${mail.id}`;
  const tuckedKey = `dana.mail.tucked.${mail.id}`;

  let scene: Scene = "profile";
  let read = recall(() => localStorage, readKey);
  let front = false; // the stamp side is up
  let spin = 0;
  let closeRequested = false; // Escape or the cross during a movement: carried out when it ends
  let timers: number[] = [];
  let animations: Animation[] = [];

  // ---- the letter's text

  mailbox.dataset.theme = mail.theme;
  desk.setAttribute("aria-label", `${mail.label} · Dana Putra`);
  $(".dateline").textContent = mail.date;
  $("#greeting").textContent = mail.greeting;
  const write = (panel: Element, text: string, className = "") => {
    const p = document.createElement("p");
    p.textContent = text;
    p.className = className;
    panel.append(p);
  };
  mail.top.forEach((text) => write($(".first .recto"), text));
  mail.middle.forEach((text) => write($(".middle .recto"), text));
  mail.bottom.forEach((text, i) =>
    write($(".last .recto"), text, i === mail.bottom.length - 1 ? "wish" : ""),
  );
  write($(".last .recto"), mail.signoff, "sign");
  const signature = new Image(352, 128);
  signature.className = "signed";
  signature.alt = "Dana";
  signature.dataset.src = "/assets/signature.png";
  $(".last .recto").append(signature);

  // ---- the box

  $<HTMLImageElement>(".box").src = boxPicture(mail);
  const snowy = mail.theme === "christmas";
  $("#wall").classList.toggle("plain", !snowy);
  if (snowy) {
    for (const piece of ["ice", "drift"])
      $<HTMLImageElement>(`.${piece}`).src = picture(`bracket-${piece}`);
  }
  if (snowy) hangGarlands($(".garland"));
  for (let i = 0; i < 14; i++) {
    // the thickness of the door: its rolled edge
    const edge = document.createElement("span");
    edge.className = "lid-edge";
    edge.style.setProperty("--z", `${-0.55 + i * 0.12}cqw`);
    door.insertBefore(edge, door.querySelector(".door"));
  }

  /** Draws the bracket and the box at the size they will grow to, and shows them as small as they are. */
  function grow(on: boolean) {
    const { size, margin, thick } = runner.dimensions;
    const times = on ? flight().width / size : 1;
    for (const [name, value] of Object.entries({
      "--big": size * times,
      "--big-reach": margin * times,
      "--big-thick": thick * times,
      // the point it grows from, on the screen's edge at the height of the rail, stays where it is
      "--big-left": (size + margin) * (1 - times),
      "--big-top": ((size * 2) / 3) * 0.8 * (1 - times),
    }))
      assembly.style.setProperty(name, `${value}px`);
    assembly.style.setProperty("--small", String(1 / times));
    carriage.classList.toggle("grown", on);
    runner.grow(times);
  }
  /** Draws all that is about to move while the pointer is on the box: the box at its full size, and unseen the veil and
   *  the envelope. So the graphics card is ready when it is pressed; the very first opening is the one people see. */
  function rehearse(on: boolean) {
    if (scene !== "profile" || (on && !runner.ready)) return;
    desk.classList.toggle("rehearsing", on);
    desk.hidden = !on;
    grow(on && !reduce.matches);
  }
  /** The envelope and the letter load when a visitor reaches for the mailbox; the door takes 1.6 s to give them out. */
  let warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    for (const img of root.querySelectorAll<HTMLImageElement>("img[data-src]")) {
      img.src = img.dataset.src ?? "";
    }
    for (const name of ["paper-cotton", "paper-laid"]) {
      new Image().src = picture(name);
    }
    void document.fonts.load("24px Caveat").then(() => fitPaper());
  }

  // ---- timing

  const after = (delay: number, run: () => void) =>
    timers.push(window.setTimeout(run, reduce.matches ? 0 : delay));
  function clear() {
    timers.forEach(clearTimeout);
    animations.forEach((a) => a.cancel());
    timers = [];
    animations = [];
  }
  function motion(
    target: string | Element,
    frames: Keyframe[],
    duration: number,
    delay = 0,
    easing = EASE,
  ) {
    const el = typeof target === "string" ? $<Element>(target) : target;
    const still = reduce.matches;
    animations.push(
      el.animate(frames, {
        duration: still ? 0 : duration,
        delay: still ? 0 : delay,
        easing,
        fill: "both",
      }),
    );
  }

  // ---- scenes

  function labels() {
    cue.hidden = front;
    flipLabel.textContent = front ? "Back to seal" : "Turn over";
    envelope.setAttribute("aria-label", front ? "Turn over to open" : "Press the seal to open");
    if (scene !== "closing") mailbox.classList.toggle("read", read);
    mailbox.setAttribute(
      "aria-label",
      `${read ? "Read again. " : "Open mailbox. "}${mail.label} from Dana`,
    );
  }
  function setScene(next: Scene) {
    const home = next === "profile";
    surface.dataset.scene = scene = next;
    lockPage(home ? "none" : next === "dispatch" ? "rest" : "inert");
    mailbox.tabIndex = toggle.tabIndex = home ? 0 : -1;
    toggle.inert = !home;
    mailbox.setAttribute("aria-hidden", String(!home));
    mailbox.setAttribute("aria-expanded", String(!home));
    desk.inert = next !== "desk";
    labels();
  }

  // ---- the box on its rail: out, or put away so that only its door looks out

  const runner = createRunner({ find: $, reduce, narrow, snowy, signal });
  let away = recall(() => sessionStorage, tuckedKey); // the visitor's choice, for the tab
  let called = false; // a narrow page: the visitor brought it out, over the content, until the page moves on
  let pivot = scrollY;

  function show(out: boolean, how?: Parameters<typeof runner.to>[1]) {
    if (!out) rehearse(false);
    dock.inert = !out;
    carriage.classList.toggle("parked", !out);
    toggle.setAttribute("aria-label", out ? "Hide the mailbox" : "Show the mailbox");
    toggle.setAttribute("aria-expanded", String(out));
    runner.to(out ? 0 : 1, how);
  }
  /** Beside the column there is room for the box. On a narrow page it would stand on the content (nothing on this site
   *  may), so there it is out only where nothing is under it, below the footer, or when it is called. */
  function settle() {
    if (scene !== "profile" || grip) return;
    const landed =
      narrow.matches && document.documentElement.scrollHeight - innerHeight - scrollY < 28;
    surface.classList.toggle("landed", landed);
    if (Math.abs(scrollY - pivot) > 14) {
      pivot = scrollY;
      called = false;
    }
    const out = !away && (!narrow.matches || landed || called);
    if (out === dock.inert) show(out);
  }
  function put(aside: boolean) {
    away = aside;
    called = !aside;
    pivot = scrollY;
    remember(() => sessionStorage, tuckedKey, aside);
    show(!aside);
    (aside ? toggle : mailbox).focus({ preventScroll: true });
  }

  // the box, or its bracket, can be pushed along the rail
  let grip: { id: number; x: number; from: number; moved: boolean } | undefined;
  let pushed = false; // the click that ends a push does not open the letter
  for (const handle of [toggle, mailbox]) {
    handle.addEventListener("pointerdown", (e) => {
      if (scene !== "profile" || !e.isPrimary || e.button !== 0 || grip) return;
      pushed = false;
      grip = { id: e.pointerId, x: e.clientX, from: runner.travel, moved: false };
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener("pointermove", (e) => {
      if (grip?.id !== e.pointerId) return;
      const dx = e.clientX - grip.x;
      if (!grip.moved && Math.abs(dx) < 5) return;
      if (!grip.moved) {
        rehearse(false);
        name();
      }
      grip.moved = true;
      runner.to(Math.max(0, Math.min(1, grip.from + dx / runner.way)), { byHand: true });
    });
    const release = (e: PointerEvent) => {
      if (grip?.id !== e.pointerId) return;
      const { x, from, moved } = grip;
      grip = undefined;
      if (!moved) return;
      pushed = true;
      if (e.type !== "pointerup") return show(!dock.inert);
      const dx = e.clientX - x;
      const aside = Math.abs(dx) > runner.way * 0.28 ? dx > 0 : from + dx / runner.way > 0.5;
      if (aside === dock.inert) show(!aside);
      else put(aside);
    };
    handle.addEventListener("pointerup", release);
    handle.addEventListener("pointercancel", release);
    handle.addEventListener("lostpointercapture", release);
  }

  /** The garland lives while the page lies still: moving, it costs a scroll some of its frames, and after half a minute
   *  without a scroll it would only drain a battery. A mouse over the box wakes it. */
  let calm = 0;
  function enliven() {
    carriage.classList.remove("still");
    clearTimeout(calm);
    calm = window.setTimeout(() => carriage.classList.add("still"), 30_000);
  }
  function hush() {
    carriage.classList.add("still");
    clearTimeout(calm);
    calm = window.setTimeout(enliven, 160);
  }

  // ---- out of the box

  function slideSeal(lock: boolean, delay: number) {
    const travel = lock ? [1, 0] : [0, 1];
    const ms = lock ? 310 : 370;
    const curve = lock ? "cubic-bezier(.4,0,.25,1)" : "cubic-bezier(.32,0,.22,1)";
    motion(
      ".clasp",
      travel.map((t) => ({ transform: `translateY(${-76 * t}%)` })),
      ms,
      delay,
      curve,
    );
    motion(
      ".pin",
      travel.map((t) => ({ transform: `scaleY(${t})` })),
      ms,
      delay,
      curve,
    );
  }
  function hingeDoor(close: boolean, delay: number) {
    const pose = (angle: number) => `${PROJECTION}rotateX(${-angle}deg)`;
    motion(
      door,
      close
        ? [
            { transform: pose(92), easing: "cubic-bezier(.42,.02,.6,.95)" },
            { transform: pose(0), offset: 0.88 },
            { transform: pose(1.2), offset: 0.94 },
            { transform: pose(0) },
          ]
        : [
            { transform: pose(0), easing: "cubic-bezier(.42,.03,.27,1)" },
            { transform: pose(94), offset: 0.85, easing: "ease-out" },
            { transform: pose(92) },
          ],
      close ? 490 : 620,
      delay,
      "linear",
    );
  }
  function slideParcel(close: boolean, delay: number) {
    const travel = [{ transform: "translate(0,0)" }, { transform: "translate(-197px,39px)" }];
    motion(
      ".resting",
      close ? travel.reverse() : travel,
      close ? 420 : 515,
      delay,
      "cubic-bezier(.35,.05,.38,1)",
    );
  }
  /** From the tray of the enlarged box to the middle of the screen. */
  function flight() {
    const from = stage.getBoundingClientRect();
    const box = mailbox.getBoundingClientRect();
    const edge = document.documentElement.clientWidth;
    const gap = edge - box.right; // the bracket between the box and the edge of the screen
    const rail = box.bottom - 0.2 * box.height;
    // room for the opened door on the left, for the raised seal above and the folded door below
    const width = Math.min(
      382,
      (edge - 12) / (1.39 + gap / box.width),
      (innerHeight - 16) / 0.93,
      (rail - 8) / 0.65,
    );
    const times = width / box.width;
    const unit = width / 900; // the photo's own pixels
    const lift = Math.max(0, rail + width * 0.28 + 6 - innerHeight);
    return {
      width,
      rest: `scale(${1 / times})`,
      zoom: `translateY(${-lift}px)`,
      scale: (397.28689 * unit) / from.width,
      dx: edge - gap * times - width + 77.5 * unit - from.left - from.width / 2,
      dy: rail - lift - 27 * unit - from.top - from.height / 2,
    };
  }
  type Flight = ReturnType<typeof flight>;
  function fly({ dx, dy, scale, width }: Flight, returning: boolean, delay: number, ms: number) {
    const track: Keyframe[] = [];
    const angles: Keyframe[] = [];
    for (let i = 0; i <= 60; i++) {
      const p = returning ? 1 - i / 60 : i / 60;
      const t = p * p * (3 - 2 * p);
      const sweep = Math.sin(t * Math.PI);
      const x = dx * (1 - t) - Math.min(width * 0.065, Math.max(0, dx * 0.21)) * sweep;
      const y = dy * (1 - t) - Math.min(width * 0.18, dy * 0.21) * sweep;
      const tilt = (1 - t) * (1 - t * 0.6);
      track.push({
        transform: `translate(${x}px,${y}px) scale(${scale + (1 - scale) * t})`,
        opacity: Math.min(1, p * 23),
      });
      // two turns in the plane and one pitch give the tray's four corners without shearing the paper
      angles.push({
        transform: `rotateZ(${-9.391 * tilt - 6 * sweep}deg) rotateX(${81.625 * tilt}deg) rotateZ(${55.282 * tilt}deg)`,
      });
    }
    motion(object, track, ms, delay, "linear");
    motion(envelope, angles, ms, delay, "linear");
    const camera = [{ perspective: "20000px" }, { perspective: "1700px" }];
    motion(".perspective", returning ? camera.reverse() : camera, ms, delay, "ease-in-out");
  }
  function dispatch() {
    if (scene !== "profile" || dock.inert) return;
    warm();
    clean();
    enliven();
    desk.classList.remove("rehearsing");
    desk.hidden = false;
    grip = undefined;
    runner.to(0, { instant: true });
    mailbox.blur();
    setScene("dispatch");
    mailbox.classList.add("delivering");
    const path = flight();
    grow(true);
    motion(assembly, [{ transform: path.rest }, { transform: `${path.zoom} scale(1)` }], 490);
    slideSeal(false, 145);
    hingeDoor(false, 530);
    after(1070, () => parcel.classList.add("fore"));
    slideParcel(false, 1150);
    motion(parcel, [{ opacity: 1 }, { opacity: 0 }], 50, 1665);
    fly(path, false, 1640, 850);
    motion("#exit", [{ opacity: 0 }, { opacity: 1 }], 255, 2220);
    motion(".actions", [{ opacity: 0 }, { opacity: 1 }], 240, 2250);
    motion(assembly, [{ opacity: 1 }, { opacity: 0 }], 330, 1850);
    after(2500, () => {
      if (scene !== "dispatch") return;
      setScene("desk");
      mailbox.classList.remove("delivering");
      animations.forEach((a) => a.cancel());
      animations = [];
      if (closeRequested) {
        closeRequested = false;
        putBack();
      } else envelope.focus({ preventScroll: true });
    });
  }

  // ---- back into the box

  function returnToBox() {
    grow(true); // again: the window may have changed while the letter was out
    const path = flight();
    const handoff = 750; // the envelope meets the tray
    mailbox.classList.add("delivering");
    parcel.classList.add("fore");
    motion(assembly, [{ opacity: 0 }, { opacity: 1 }], 290);
    motion(
      assembly,
      [{ transform: `${path.zoom} scale(1)` }, { transform: path.rest }],
      415,
      handoff + 1060,
    );
    hingeDoor(true, handoff + 450);
    slideSeal(true, handoff + 955);
    fly(path, true, 0, 785);
    motion(parcel, [{ opacity: 0 }, { opacity: 1 }], 42, handoff - 15);
    slideParcel(true, handoff + 28);
    after(handoff + 445, () => parcel.classList.remove("fore"));
    after(handoff + 1490, () => {
      clean();
      setScene("profile");
      desk.hidden = true;
      settle();
      (dock.inert ? toggle : mailbox).focus({ preventScroll: true });
    });
  }
  function putBack() {
    if (scene !== "desk") return;
    if (front) {
      spin += 180;
      front = false;
    }
    resetTilt();
    setScene("return");
    motion(".actions", [{ opacity: 1 }, { opacity: 0 }], 130);
    motion("#exit", [{ opacity: 1 }, { opacity: 0 }], 130);
    returnToBox();
  }
  function requestReturn() {
    if (scene === "desk") putBack();
    else if (scene === "dispatch" || scene === "opening") closeRequested = true;
  }

  // ---- the envelope on the desk: it leans toward the mouse and turns over by drag, button or arrow key

  function resetTilt() {
    object.classList.remove("lift", "dragging");
    envelope.style.removeProperty("--x");
    envelope.style.removeProperty("--y");
    turn.style.setProperty("--spin", `${spin}deg`);
  }
  function rotate(direction = 1) {
    if (scene !== "desk") return;
    front = !front;
    spin += direction * 180;
    resetTilt();
    labels();
    if (!reduce.matches) {
      object.animate(
        [{ translate: "0 0" }, { translate: "0 -24px", offset: 0.43 }, { translate: "0 0" }],
        { duration: 880, easing: "ease-in-out" },
      );
    }
  }
  let press: { x: number; id: number; drag: boolean } | undefined;
  let dragged = false; // the click that ends a drag does not open the letter
  envelope.onpointerdown = (e) => {
    if (e.button !== 0 || scene !== "desk" || !e.isPrimary) return;
    press = { x: e.clientX, id: e.pointerId, drag: false };
    dragged = false;
    envelope.setPointerCapture(e.pointerId);
  };
  envelope.onpointermove = (e) => {
    if (scene !== "desk" || reduce.matches) return;
    const box = stage.getBoundingClientRect();
    if (press?.id === e.pointerId) {
      const dx = e.clientX - press.x;
      if (press.drag || Math.abs(dx) > 7) {
        press.drag = true;
        object.classList.add("dragging", "lift");
        const angle = Math.max(-158, Math.min(158, (dx / box.width) * 220));
        turn.style.setProperty("--spin", `${spin + angle}deg`);
        return;
      }
    }
    if (e.pointerType !== "mouse") return;
    object.classList.add("lift");
    envelope.style.setProperty("--x", `${((e.clientY - box.top) / box.height - 0.5) * -8}deg`);
    envelope.style.setProperty("--y", `${((e.clientX - box.left) / box.width - 0.5) * 10}deg`);
  };
  envelope.onpointerup = (e) => {
    if (press?.id !== e.pointerId) return;
    const dx = e.clientX - press.x;
    // with reduced motion the envelope does not follow the finger, but a swipe still turns it
    dragged = press.drag || Math.abs(dx) > 7;
    press = undefined;
    if (dragged && Math.abs(dx) > envelope.clientWidth * 0.17) rotate(Math.sign(dx));
    else resetTilt();
  };
  envelope.onpointercancel = () => {
    press = undefined;
    resetTilt();
  };
  envelope.onpointerleave = () => {
    if (!press) resetTilt();
  };
  envelope.onclick = (e) => {
    if (dragged && e.detail) dragged = false;
    else open();
  };

  // ---- opening: the wax lifts, the flap folds back, the paper slides out and unfolds

  /** Where the envelope waits while the paper is out, and where the paper then is on the screen. */
  function pocket() {
    const { left, top, width: w, height: h } = stage.getBoundingClientRect();
    const k = Math.min(0.94, (innerHeight * 0.86) / (1.8 * h));
    const cy = top + h / 2;
    const lift = innerHeight / 2 - cy + h * k * 0.37;
    return {
      parked: `translateY(${lift}px) rotate(0deg) scale(${k})`,
      out: `translateY(${innerHeight * 0.65 + h}px) rotate(3deg) scale(${k * 0.95})`,
      cx: left + w / 2,
      cy: cy + lift + (-0.5 + 0.05 + 0.79 * (0.5 + EXTENSION / 100)) * h * k,
      width: w * 0.9 * k,
      height: h * 0.79 * k,
    };
  }
  function foldFlap(shut: boolean, delay: number, duration: number) {
    const half = duration / 2;
    const frames = shut
      ? [...FLAP]
          .reverse()
          .map(({ transform, zIndex }, i) => ({ transform, zIndex, offset: [0, 0.49, 0.51, 1][i] }))
      : FLAP;
    motion(".flap", frames, duration, delay, "cubic-bezier(.35,.05,.29,1)");
    const shade = [
      { transform: "scaleY(1)", opacity: 1 },
      { transform: "scaleY(.68)", opacity: 0.45 },
      { transform: "scaleY(.03)", opacity: 0 },
    ];
    motion(
      ".flap-shadow",
      shut ? shade.reverse() : shade,
      half,
      delay + (shut ? half : 0),
      shut ? "ease-out" : "ease-in",
    );
    const darken = [{ filter: "brightness(1)" }, { filter: "brightness(.74)" }];
    const lighten = [...darken].reverse();
    motion(".flap .outer", shut ? lighten : darken, half, delay + (shut ? half : 0));
    motion(".flap .inner", shut ? darken : lighten, half, delay + (shut ? 0 : half));
  }
  function open() {
    if (scene !== "desk") return;
    if (front) return rotate();
    resetTilt();
    setScene("opening");
    const spot = pocket();
    motion(
      ".seal",
      [
        { transform: "none", opacity: 1 },
        { transform: "translateY(2%) scale(.955)", opacity: 1, offset: 0.24 },
        { transform: "translate(-3%,-10%) rotate(-11deg) scale(1.11)", opacity: 1, offset: 0.64 },
        { transform: "translate(-4%,-26%) rotate(-18deg) scale(1.12)", opacity: 0 },
      ],
      395,
      0,
      "ease-in-out",
    );
    foldFlap(false, 210, 640);
    motion(insert, [{ opacity: 0 }, { opacity: 1 }], 75, 410);
    motion(".pocket-shade", [{ opacity: 0 }, { opacity: 0.8 }], 290, 380);
    motion(
      object,
      [{ transform: "none" }, { transform: spot.parked }],
      820,
      0,
      "cubic-bezier(.38,.02,.25,1)",
    );
    motion(
      insert,
      [{ translate: "0 0" }, { translate: `0 ${EXTENSION}%` }],
      590,
      680,
      "cubic-bezier(.45,.03,.25,1)",
    );
    after(1275, () => {
      if (scene !== "opening") return;
      unfold();
      if (closeRequested) {
        closeRequested = false;
        closeLetter();
        if (surface.dataset.scene === "closing") return;
      }
      motion(
        object,
        [
          { transform: spot.parked, opacity: 1 },
          { transform: spot.out, opacity: 0 },
        ],
        615,
        0,
        "cubic-bezier(.42,.03,.46,1)",
      );
    });
  }

  // ---- the letter

  /** The largest handwriting with which the whole letter, folded or open, fits the screen without scrolling. */
  function fitPaper() {
    if (!dialog.open) return;
    const wide = landscape.matches;
    const room = scrollArea.clientHeight - 2;
    sheet.style.removeProperty("--mid");
    const measure = (size: number) => {
      sheet.style.setProperty("--type", `${size}px`);
      const a = first.offsetHeight;
      const b = middle.offsetHeight;
      const c = last.offsetHeight;
      return wide ? b : a + Math.max(a, b, c) + c;
    };
    let low = 10;
    let high = parseFloat(getComputedStyle(surface).fontSize) * 1.455;
    if (!wide) high = Math.min(high, Math.max(16, scrollArea.clientWidth * 0.058));
    if (measure(high) > room) {
      for (let i = 0; i < 8; i++) {
        const size = (low + high) / 2;
        if (measure(size) <= room) low = size;
        else high = size;
      }
      measure(Math.floor(low * 10) / 10);
    }
    if (!wide) {
      // folded, neither outer panel may stick out past the middle one
      sheet.style.setProperty("--mid", `${Math.max(first.offsetHeight, last.offsetHeight)}px`);
    }
  }
  function hinge(panel: HTMLElement, side: 1 | -1, delay: number, closing = false) {
    const across = landscape.matches;
    const pose = (angle: number) =>
      `rotate${across ? "Y" : "X"}(${(across ? -1 : 1) * angle * side}deg)`;
    const duration = closing ? 515 : 715;
    const curve = closing ? "cubic-bezier(.41,.05,.36,1)" : "cubic-bezier(.28,.08,.29,1)";
    for (const face of panel.children) {
      motion(
        face,
        [
          { filter: `brightness(${closing ? 1 : 0.96})` },
          { filter: "brightness(.78)", offset: 0.48 },
          { filter: `brightness(${closing ? 0.98 : 1})` },
        ],
        duration,
        delay,
        curve,
      );
    }
    motion(
      panel,
      closing
        ? [
            { transform: pose(0) },
            { transform: pose(84), offset: 0.5 },
            { transform: pose(175), offset: 0.87 },
            { transform: pose(179.85) },
          ]
        : [
            { transform: pose(179.85) },
            { transform: pose(93), offset: 0.42 },
            { transform: pose(-1.3), offset: 0.86 },
            { transform: pose(0) },
          ],
      duration,
      delay,
      curve,
    );
  }
  /** The transform that lays the folded sheet exactly on `target` (the paper in the envelope). */
  function paperPose(target: Spot) {
    const part: Rect = middle.getBoundingClientRect();
    const box: Rect = sheet.getBoundingClientRect();
    const cx = part.left + part.width / 2;
    const cy = part.top + part.height / 2;
    sheet.style.transformOrigin = `${cx - box.left}px ${cy - box.top}px`;
    const sideways = part.height > part.width;
    const x = (sideways ? target.height : target.width) / part.width;
    const y = (sideways ? target.width : target.height) / part.height;
    return `translate(${target.cx - cx}px,${target.cy - cy}px) rotate(${sideways ? 90 : 0}deg) scale(${x},${y})`;
  }
  function unfold() {
    const { left, top, width, height } = insert.getBoundingClientRect();
    dialog.showModal();
    fitPaper();
    const pose = paperPose({ cx: left + width / 2, cy: top + height / 2, width, height });
    motion(
      sheet,
      [
        { transform: pose, opacity: 0 },
        { transform: pose, opacity: 1, offset: 0.05 },
        { transform: "none", opacity: 1 },
      ],
      785,
    );
    motion(insert, [{ opacity: 1 }, { opacity: 0 }], 70);
    hinge(first, -1, 150);
    hinge(last, 1, 332);
    motion(middle, [{ filter: "brightness(.72)" }, { filter: "brightness(1)" }], 510, 350);
    sheet.style.setProperty("--shade", "0");
    after(405, () => {
      setScene("reading");
    });
    after(885, () => {
      sheet.style.setProperty("--shade", "1"); // not before the last fold is down: it would frame an empty place
      sheet.classList.add("signing");
    });
  }
  function closeLetter() {
    if (scene === "closing" || !dialog.open) return;
    // closed while it still unfolds: let that movement end, then fold it again
    const unfolding = animations.find(
      (a) =>
        a.effect instanceof KeyframeEffect &&
        a.effect.target === last &&
        (a.pending || a.playState === "running"),
    );
    if (unfolding && !reduce.matches) {
      if (dialog.classList.contains("queued")) return;
      dialog.classList.add("queued");
      const done = () => dialog.classList.remove("queued");
      unfolding.finished.then(() => {
        done();
        closeLetter();
      }, done);
      return;
    }
    clear();
    read = true;
    remember(() => localStorage, readKey, true);
    setScene("closing");
    spin = 0; // two turns on the desk add up to a full circle, which it would spin back on its way home
    resetTilt();
    dialog.classList.add("closing");
    sheet.style.setProperty("--shade", "0");
    // the open envelope comes back under the dialog and its own paper takes over from the folded sheet
    const spot = pocket();
    const toMouth = paperPose(spot);
    hinge(last, 1, 0, true);
    hinge(first, -1, 225, true);
    motion(middle, [{ filter: "brightness(1)" }, { filter: "brightness(.9)" }], 410, 85);
    motion(
      sheet,
      [
        { transform: "none", opacity: 1 },
        { transform: "none", opacity: 1, offset: 0.53, easing: "cubic-bezier(.42,.01,.28,1)" },
        { transform: toMouth, opacity: 1, offset: 0.935 },
        { transform: toMouth, opacity: 0 },
      ],
      1200,
      0,
      "linear",
    );
    motion(
      object,
      [
        { transform: spot.out, opacity: 0, easing: "cubic-bezier(.26,.04,.2,1)" },
        { transform: spot.parked, opacity: 1, offset: 0.335 },
        {
          transform: spot.parked,
          opacity: 1,
          offset: 0.654,
          easing: "cubic-bezier(.37,.02,.29,1)",
        },
        { transform: "translateY(0px) rotate(0deg) scale(1)", opacity: 1 },
      ],
      1930,
      415,
      "linear",
    );
    motion(insert, [{ opacity: 0 }, { opacity: 1 }], 70, 1110);
    motion(
      insert,
      [{ translate: `0 ${EXTENSION}%` }, { translate: "0 0" }],
      535,
      1180,
      "cubic-bezier(.43,0,.31,1)",
    );
    motion(".pocket-shade", [{ opacity: 0.8 }, { opacity: 0 }], 260, 1665);
    foldFlap(true, 1660, 590);
    motion(
      ".seal",
      [
        { opacity: 0, transform: "translateY(-13%) rotate(-7deg) scale(1.09)" },
        { opacity: 1, transform: "translateY(1%) scale(.965)", offset: 0.74 },
        { opacity: 1, transform: "none" },
      ],
      270,
      2105,
      "ease-in-out",
    );
    after(2410, () => {
      if (scene !== "closing") return;
      dialog.close();
      animations.forEach((a) => a.cancel()); // everything is back where it started
      animations = [];
      desk.classList.add("resealed");
      setScene("return");
      returnToBox();
    });
  }
  /** Everything back to rest, without a transition. */
  function clean() {
    clear();
    grow(false);
    closeRequested = false;
    front = false;
    spin = 0;
    desk.classList.remove("resealed");
    parcel.classList.remove("fore");
    mailbox.classList.remove("delivering");
    object.classList.add("dragging"); // no transition while the turntable goes back to zero
    turn.style.setProperty("--spin", "0deg");
    void object.offsetWidth;
    resetTilt();
    if (dialog.open) dialog.close();
    dialog.classList.remove("closing");
    sheet.classList.remove("signing");
  }

  // ---- controls

  mailbox.onclick = (e) => {
    if (pushed && e.detail) return;
    surface.classList.toggle("keys", !e.detail);
    dispatch();
  };
  mailbox.onpointerenter = () => {
    warm();
    enliven();
    rehearse(true);
  };
  mailbox.onpointerleave = () => rehearse(false);
  mailbox.onfocus = warm;
  toggle.onclick = (e) => {
    if (!(pushed && e.detail)) put(!dock.inert);
  };
  toggle.onkeydown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    put(e.key === "ArrowRight");
  };
  cue.onclick = open;
  flip.onclick = () => rotate();
  // the glass pill that names every link of the site under the mouse (cursor-label.tsx) names these two as well; it
  // listens on the document, where all that happens in here looks like the host
  const name = (text = "", e?: PointerEvent) => {
    if (text) host.dataset.cursorText = text;
    host.dispatchEvent(
      new PointerEvent(text ? "pointerover" : "pointerout", {
        bubbles: true,
        pointerType: e?.pointerType,
        clientX: e?.clientX,
        clientY: e?.clientY,
      }),
    );
    if (!text) delete host.dataset.cursorText;
  };
  for (const [button, text] of [
    [mailbox, () => "Open the letter"],
    [toggle, () => (dock.inert ? "Show the mailbox" : "Hide the mailbox")],
  ] as const) {
    button.addEventListener("pointerenter", (e) => name(text(), e));
    for (const end of ["pointerleave", "click"]) button.addEventListener(end, () => name());
  }
  $("#exit").onclick = requestReturn;
  $("#close").onclick = closeLetter;
  desk.onclick = (e) => {
    if (e.target === desk || e.target === stage) putBack();
  };
  dialog.onclick = (e) => {
    if (e.target === dialog || e.target === scrollArea) closeLetter();
  };
  dialog.oncancel = (e) => {
    e.preventDefault();
    closeLetter();
  };
  document.addEventListener(
    "keydown",
    (e) => {
      if (dialog.open || e.defaultPrevented) return;
      if (scene === "profile") {
        if (e.key === "Escape" && dock.contains(root.activeElement)) put(true);
        return;
      }
      const arrow = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (e.key === "Tab") {
        surface.classList.add("keys");
        if (scene === "dispatch") e.preventDefault(); // the page behind is not inert yet
      }
      if (e.key !== "Escape" && !arrow) return;
      e.preventDefault();
      e.stopPropagation(); // the page's own arrow keys (slides, stories) stay quiet
      if (scene === "return" || scene === "closing") return;
      if (arrow) rotate(arrow);
      else requestReturn();
    },
    { signal, capture: true },
  );
  addEventListener(
    "scroll",
    () => {
      hush();
      settle();
    },
    { passive: true, signal },
  );
  narrow.addEventListener("change", settle, { signal });
  const resized = new ResizeObserver(fitPaper);
  resized.observe(scrollArea);
  const turned = new ResizeObserver(settle); // another page has another height
  turned.observe(document.body);

  desk.inert = true;
  show(false, { instant: true }); // it comes sliding out of the wall
  settle();
  enliven();
  labels();

  return () => {
    resized.disconnect();
    turned.disconnect();
    clearTimeout(calm);
    clean();
  };
}
