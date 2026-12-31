// What the cat does when nobody plays with it: it peeps out of its own accord now and then, and follows a mouse that comes
// near with its eyes first, its head later and its ears last. The owner's timing (Dana-New-Year-2027-Paradev-v8.1).
import type { Pose } from "./poses";

const clamp = (t: number, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const pulse = (t: number, at: number, width: number) => Math.exp(-(((t - at) / width) ** 2));

/** The head beside the frame: where, how large, how far out (0 to 1), its pose, and the nudge it gives the hat. */
export type Peek = { x: number; y: number; k: number; out: number; pose: Pose; nudge: number };

export function createCuriosity(start: number) {
  let mouse: { x: number; y: number } | undefined;
  let seen = -1e5;
  let last = start;
  let next = start + 5200;
  let out = 0;
  let near = false;
  let episode = 0;
  let story = -1e5;
  let since = 0;
  let gx = 0;
  let gy = 0;
  let hx = 0;
  let hy = 0;
  let tilt = 0;
  let interest = 0;
  let peek: Peek | undefined;

  return {
    /** Where the mouse is, in percent of the portrait's width from its corner; nothing when it has gone. */
    look(at: { x: number; y: number } | undefined, now: number) {
      mouse = at;
      if (at) seen = now;
    },
    get peek() {
      return peek;
    },
    update(now: number, free: boolean, covered: boolean) {
      const dt = clamp(now - last, 1, 54);
      last = now;
      if (!free || covered) {
        story = -1e5;
        next = now + 11_800;
        mouse = undefined;
      }
      if (!free) {
        out = 0;
        near = false;
        return (peek = undefined);
      }
      const here = mouse && now - seen < 5100 ? mouse : undefined;
      const watched = !!here && Math.hypot(here.x - 106, here.y - 21) < (near ? 128 : 104);
      if (watched) {
        if (!near) {
          episode++;
          since = now;
        }
        next = now + 14_500;
        story = -1e5;
      } else if (now > next) {
        episode++;
        story = since = now;
        next = now + 15_800 + Math.random() * 13_500;
      }
      near = watched;
      const t = (now - since) / 1000;
      const mode = episode % 3;
      const pick = (values: [number, number, number]) => values[mode] ?? 0;
      const age = (now - story) / 1000;
      const peeping = age < pick([3.16, 3.58, 2.91]);
      const move = (from: number, to: number, time: number) =>
        from + (to - from) * (1 - Math.exp(-dt / time));
      const rise = watched ? 1 : peeping ? 0.92 + 0.079 * Math.cos(age * 3.5 + mode) : 0;
      out = move(out, rise, rise > out ? 153 : 165);
      if (out < 0.009) return (peek = undefined);
      const across =
        watched && here
          ? clamp((here.x - 144) / 72, -1, 1)
          : pick([0.63, -0.74, 0.22]) * Math.cos(t * 2.85);
      const down =
        watched && here
          ? clamp((here.y - 49) / 82, -1, 1)
          : pick([-0.57, -0.84, 0.4]) * Math.cos(t * 2.34);
      gx = move(gx, across, 63);
      gy = move(gy, down, 63);
      hx = move(hx, gx, 165);
      hy = move(hy, gy, 150);
      interest = move(interest, watched ? 1 : 0, 239);
      const loop = t % 4.76;
      // an alert entrance, an attentive half-squint, then a friendly slow blink
      const focus = pulse(loop, 0.92, 0.48) + 0.93 * pulse(loop, 3.68, 0.57);
      const blink = pulse(loop, 1.71 + mode * 0.18, 0.142) + pulse(loop, 4.33, 0.075);
      const happy = pulse(loop, 1.81 + mode * 0.18, 0.53);
      const smile = 0.37 + 0.5 * happy + 0.11 * Math.sin(t * 3.35);
      const mouth =
        (mode === 2 ? 0.52 : 0.31) * pulse(loop, 2.39, 0.26) + 0.16 * pulse(loop, 0.37, 0.14);
      const open = (0.961 - (0.209 + 0.071 * interest) * focus - 0.12 * happy) * (1 - clamp(blink));
      const twitch = (p: number) =>
        12 * pulse(p, 0.62, 0.076) - 6 * pulse(p, 0.763, 0.1) + 6 * pulse(p, 0.91, 0.08);
      const left = 3 * Math.sin(t * 3.96) + twitch(loop) + 13 * pulse(loop, 2.68, 0.112) - 6 * hx;
      const right =
        2.7 * Math.cos(t * 3.33) + twitch(loop - 0.23) + 11 * pulse(loop, 2.9, 0.11) + 6 * hx;
      tilt = move(tilt, -8 * hx + Math.sin(t * 2.25 + mode) * 4.3 + 6 * happy, 132);
      const pose: Pose = [
        hx * 20,
        -hy * 15 + 1.3 * Math.sin(t * 3.7) - happy * 5,
        tilt + 14 * (1 - out),
        gx,
        gy,
        open,
        mouth,
        left,
        right,
        smile,
      ];
      return (peek = {
        x: 58 + 86 * out,
        y: 57 - out * 8 + Math.sin(t * 3.2) * 1.75 + 2.62 * happy,
        k: 0.75 + 0.304 * out,
        out,
        pose,
        nudge: out * (2.7 + 2 * Math.sin(t * 4.1) + 5 * pulse(t, 0.345, 0.15)),
      });
    },
  };
}
