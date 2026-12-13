/** One step of the poster strip: where it stands (px, from 0 down to -loop, then round again) after `dt`
 *  seconds at `rate` (0 to 1) of `speed` px/s. The strip is two identical sets, so jumping a whole `loop`
 *  looks like nothing happened. */
export function advance(x: number, speed: number, rate: number, dt: number, loop: number) {
  const next = x - speed * rate * dt;
  return next <= -loop ? next + loop : next;
}

/** `rate` moving toward `target`, with `tau` seconds as the time constant (never past it). */
export function ease(rate: number, target: number, dt: number, tau: number) {
  const next = rate + (target - rate) * (1 - Math.exp(-dt / tau));
  return Math.min(Math.max(next, Math.min(rate, target)), Math.max(rate, target));
}
