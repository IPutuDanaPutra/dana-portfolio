// A soft glass "tick" synthesized with Web Audio: no file, no request, no CSP change.
// Browsers keep audio locked until the visitor clicks or presses a key, so the context is made then.
let ctx: AudioContext | undefined;
let last = 0;

function unlock() {
  ctx ??= new AudioContext();
  void ctx.resume();
}

if (typeof window !== "undefined") {
  for (const type of ["pointerdown", "keydown"]) addEventListener(type, unlock, { once: true });
}

const PARTIALS = [
  { hz: 1760, peak: 0.035 },
  { hz: 2637, peak: 0.012 }, // a fifth up, adds the glassy ring
];

export function hoverSound() {
  const now = performance.now();
  if (ctx?.state !== "running" || now - last < 60) return;
  last = now;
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
