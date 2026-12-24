type Flake = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  spin: number;
};

/** Loose snow that falls off the box while it slides: up to 88 flakes that keep the momentum of the push, for less than
 *  a second. Nothing is drawn while the box stands still. */
export function createSnow(canvas: HTMLCanvasElement, wall: HTMLElement) {
  const c = canvas.getContext("2d");
  const flakes: Flake[] = [];
  let spent = 0;
  let size = 0;
  let width = 0;
  let height = 0;
  let frame = 0;
  let before = 0;

  function draw(now: number) {
    frame = 0;
    if (!c) return;
    const dt = Math.max(0.001, Math.min(0.145, (now - before) / 1000));
    before = now;
    const time = now / 1000;
    const wind =
      0.48 * Math.sin(time * 1.69) +
      0.21 * Math.sin(time * 2.85 + 0.8) +
      0.26 * Math.sin(time * 0.85);
    c.clearRect(0, 0, width, height);
    for (let i = flakes.length - 1; i >= 0; i--) {
      const p = flakes[i] as Flake;
      p.age += dt;
      if (p.y > height + 4 || p.age > p.life || p.x > width + 6) {
        flakes.splice(i, 1);
        continue;
      }
      const drag = 2.7 / (0.65 + p.r * 0.28);
      p.vx += (wind * size * 0.33 - p.vx) * drag * dt;
      p.vy += (size * 8.6 - drag * p.vy) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.spin += dt * 4;
      c.globalAlpha = Math.min(1, 6 * (1 - p.age / p.life));
      c.beginPath();
      c.ellipse(p.x, p.y, p.r * 1.05, p.r * 0.82, p.spin, 0, 2 * Math.PI);
      c.fillStyle = "#f4faff";
      c.strokeStyle = "#8498b398";
      c.lineWidth = 0.65;
      c.fill();
      c.stroke();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(p.x - 0.27 * p.r, p.y - 0.35 * p.r, p.r * 0.61, 0, 2 * Math.PI);
      c.fill();
    }
    if (flakes.length) frame = requestAnimationFrame(draw);
  }

  return {
    /** The field reaches a little past the box, up and to the left; `margin` is the room between box and screen edge. */
    resize(boxWidth: number, margin: number) {
      size = boxWidth;
      width = size * 1.55 + margin;
      height = wall.clientHeight + size * 0.45;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.ceil(width * 2);
      canvas.height = Math.ceil(height * 2);
      c?.setTransform(2, 0, 0, 2, 0, 0);
    },
    /** `moved` of the way (0 to 1) since the last call, the box now `slide` px to the right, at `speed` ways a second. */
    shed(moved: number, slide: number, speed: number) {
      spent += Math.abs(moved) * 51;
      for (; spent >= 1; spent--) {
        if (flakes.length >= 88) continue;
        const low = Math.random() < 0.24; // off the rail, off the front edge of the roof, or off the roof
        const front = Math.random() < 0.4;
        const at = low
          ? 0.22 + Math.random() * 0.73
          : front
            ? 0.115 + Math.random() * 0.17
            : 0.34 + Math.random() * 0.59;
        const x = size * (0.55 + at) + slide;
        if (x > width + 1) continue;
        const drop = low
          ? 0.565
          : front
            ? 0.046 + Math.random() * 0.035
            : 0.18 + Math.random() * 0.037;
        const push = Math.max(-0.58, Math.min(0.58, speed));
        flakes.push({
          x,
          y: size * (0.45 + drop),
          r: Math.max(1, size / 119) * (0.72 + Math.random() ** 2 * 2.28),
          vx: (Math.random() - 0.66) * size * 0.84 + push * (Math.random() * 0.45 + 0.18) * size,
          vy: -(0.06 + Math.random() * 0.32) * size,
          age: 0,
          life: 0.43 + Math.random() * 0.37,
          spin: Math.random() * 6.28,
        });
      }
      if (flakes.length && !frame) {
        before = performance.now();
        frame = requestAnimationFrame(draw);
      }
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      flakes.length = 0;
      c?.clearRect(0, 0, width, height);
    },
  };
}
