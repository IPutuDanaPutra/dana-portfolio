// Soft sounds synthesized with Web Audio: no file, no request, no CSP change.
//  - hoverSound: a glass "tick", for links and posters.
//  - dropSound: a water droplet that bounces once, for the organization logos.
//  - paperSlide, paperScrub, paperTap: paper rustling under a hand, for the story cards and the polaroids.
// Browsers keep audio locked until the visitor clicks or presses a key, so the context is made then.
let ctx: AudioContext | undefined;
let lastTick = 0;
let lastDrop = 0;
let lastPaper = 0;

/** Makes (and starts) the audio context. Called by the first click or key press anywhere, and by anything
 *  that starts on a click itself (a drag), so the first gesture is not lost. */
export function unlockAudio() {
  ctx ??= new AudioContext();
  void ctx.resume();
}
const unlock = unlockAudio;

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

// Paper. A buffer of soft noise with a crinkly texture (a new "fiber" every few milliseconds, smoothed), kept
// and reused; every paper sound plays it through a band that keeps the whisper (about 1.5 to 3 kHz) and is
// softened at both ends. Measured through an analyser at the output: the slide peaks around 0.04 to 0.06
// (RMS about 0.012), a fast drag stays under 0.035 and the set-down under 0.03; the glass tick is 0.035.
let paperBuffer: AudioBuffer | undefined;

function paperNoise(c: AudioContext) {
  if (paperBuffer) return paperBuffer;
  const length = Math.floor(c.sampleRate * 1.4);
  const buffer = c.createBuffer(1, length, c.sampleRate);
  const data = buffer.getChannelData(0);
  let soft = 0;
  let level = 0.5;
  let target = 0.5;
  const fiber = Math.floor(c.sampleRate / 190);
  for (let i = 0; i < length; i++) {
    if (i % fiber === 0) target = 0.2 + Math.random() * 0.8;
    level += (target - level) * 0.05;
    soft += (Math.random() * 2 - 1 - soft) * 0.55;
    data[i] = soft * level;
  }
  // the loop point must not click: fade the last 20 ms into the first
  const join = Math.floor(c.sampleRate * 0.02);
  for (let i = 0; i < join; i++) {
    const k = i / join;
    data[length - join + i] = (data[length - join + i] ?? 0) * (1 - k) + (data[i] ?? 0) * k;
  }
  return (paperBuffer = buffer);
}

function paperChain(c: AudioContext, out: GainNode, centre: number) {
  const band = c.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = centre;
  band.Q.value = 0.6;
  const high = c.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 420;
  const low = c.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 5200;
  band.connect(high);
  high.connect(low);
  low.connect(out);
  out.connect(c.destination);
  return band;
}

/** One slow stroke of a sheet of paper, when the mouse comes onto a set of cards (not again within 0.9 s). */
export function paperSlide() {
  const now = performance.now();
  if (ctx?.state !== "running" || now - lastPaper < 900) return;
  lastPaper = now;
  const t = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = paperNoise(ctx);
  const gain = ctx.createGain();
  const band = paperChain(ctx, gain, 2800);
  band.frequency.setValueAtTime(2800, t);
  band.frequency.exponentialRampToValueAtTime(1500, t + 0.36);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.09, t + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  source.connect(band);
  source.start(t, Math.random() * 0.8);
  source.stop(t + 0.46);
}

/** The faint pat of a photo set down. */
export function paperTap() {
  if (ctx?.state !== "running") return;
  const t = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = paperNoise(ctx);
  const gain = ctx.createGain();
  const soften = ctx.createBiquadFilter();
  soften.type = "lowpass";
  soften.frequency.value = 900;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.2, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  source.connect(soften);
  soften.connect(gain);
  gain.connect(ctx.destination);
  source.start(t, Math.random() * 0.8);
  source.stop(t + 0.1);
}

/** Paper rustling for as long as a photo is dragged and as loud as it moves: `move(speed)` takes the
 *  pointer's speed in px/ms (it starts the sound the first time it is loud enough), `end()` lets it fade. */
export function paperScrub() {
  let source: AudioBufferSourceNode | undefined;
  let gain: GainNode | undefined;
  let band: BiquadFilterNode | undefined;
  return {
    move(speed: number) {
      if (ctx?.state !== "running") return;
      const c = ctx;
      if (!source) {
        source = c.createBufferSource();
        source.buffer = paperNoise(c);
        source.loop = true;
        gain = c.createGain();
        gain.gain.value = 0.0001;
        band = paperChain(c, gain, 1800);
        source.connect(band);
        source.start(c.currentTime, Math.random() * 0.8);
      }
      const loud = Math.min(1, speed / 1.8);
      const t = c.currentTime;
      gain?.gain.setTargetAtTime(speed < 0.06 ? 0.0001 : 0.025 + 0.125 * loud, t, 0.05);
      band?.frequency.setTargetAtTime(1500 + 1500 * loud, t, 0.05);
    },
    end() {
      if (!source || !gain || !ctx) return;
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setTargetAtTime(0.0001, t, 0.04);
      source.stop(t + 0.25);
      source = undefined;
    },
  };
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
