// Soft sounds synthesized with Web Audio: no file, no request, no CSP change. Mouse hover is silent by
// default; sound is a deliberate, local choice (owner, 2026-12-14):
//  - hoverSound: a glass "tick" when the mouse enters a link of the home page's Experiments and Writings
//    sections (the sections carry `data-hover-sound`; components/cursor-label.tsx checks for it).
//  - paperSlide: one slow paper stroke when the mouse comes onto the home page's story cards.
//  - paperScrub, paperTap: paper rustling under a dragged polaroid and the pat of setting it down
//    (components/case-study/polaroid-board.tsx).
// A water-drop sound for the organization logos and a tick for the poster captions existed until then
// (git history: components/hover-sound.ts before the "hover sound only where asked" commit).
// Browsers keep audio locked until the visitor clicks or presses a key, so the context is made then.
let ctx: AudioContext | undefined;
let lastTick = 0;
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
}
