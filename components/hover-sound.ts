// Two soft sounds synthesized with Web Audio: no file, no request, no CSP change.
//  - hoverSound: a glass "tick", for links and posters.
//  - dropSound: a water droplet that bounces once, for the organization logos.
// Browsers keep audio locked until the visitor clicks or presses a key, so the context is made then.
let ctx: AudioContext | undefined;
let lastTick = 0;
let lastDrop = 0;

function unlock() {
  ctx ??= new AudioContext();
  void ctx.resume();
}

const PARTIALS = [
  { hz: 1760, peak: 0.035 },
  { hz: 2637, peak: 0.012 }, // a fifth up, adds the glassy ring
];

export function hoverSound() {
  const now = performance.now();
  if (ctx?.state !== "running" || now - lastTick < 60) return;
  lastTick = now;
  const t = ctx.currentTime;
  for (const { hz, peak } of PARTIALS) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = hz;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.14);
  }
}

// A drop is a sine whose pitch climbs fast (a bubble closing, as in water), softened by a low-pass; the
// second, quieter and higher one a beat later is the bounce.
const DROPS = [
  { after: 0, from: 330, to: 760, peak: 0.045 },
  { after: 0.09, from: 450, to: 1040, peak: 0.02 },
];

export function dropSound() {
  const now = performance.now();
  if (ctx?.state !== "running" || now - lastDrop < 120) return;
  lastDrop = now;
  const t = ctx.currentTime;
  const soften = ctx.createBiquadFilter();
  soften.type = "lowpass";
  soften.frequency.value = 2200;
  soften.connect(ctx.destination);
  for (const { after, from, to, peak } of DROPS) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const at = t + after;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + 0.07);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
    osc.connect(gain).connect(soften);
    osc.start(at);
    osc.stop(at + 0.22);
  }
}

if (typeof window !== "undefined") {
  for (const type of ["pointerdown", "keydown"]) addEventListener(type, unlock, { once: true });
  // The logos: one drop each time the mouse enters one (moving inside the same logo is silent).
  let inside: Element | null = null;
  document.addEventListener("pointerover", (e) => {
    const logo =
      e.pointerType === "mouse" && e.target instanceof Element
        ? e.target.closest(".org-link")
        : null;
    if (logo && logo !== inside) dropSound();
    inside = logo ?? inside;
  });
  document.addEventListener("pointerout", (e) => {
    if (inside && !(e.relatedTarget instanceof Node && inside.contains(e.relatedTarget)))
      inside = null;
  });
}
