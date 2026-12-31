// Goes through the New Year (lib/season.ts: "new-year") like a visitor, with real mouse and key events, and says what does
// not hold. About a minute.
//   BASE=http://localhost:3000 node docs/tools/new-year-check.mjs
import { BASE, launch, sleep } from "./cdp.mjs";

let failed = 0;
const check = (name, ok, seen = "") => {
  if (!ok) failed++;
  console.log(ok ? "ok  " : "FAIL", name, ok ? "" : JSON.stringify(seen));
};
const S = 'document.querySelector("dana-new-year")?.shadowRoot';
const B = `${S}?.querySelector("button")`;

async function visit({ path = "/", reduced = false, touch = false, ...size }) {
  const c = await launch({ width: 1280, height: 800, dpr: 1, port: 9400 + Math.floor(Math.random() * 500), ...size });
  const errors = [];
  c.listeners.push((m) => {
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description);
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push(m.params.entry.text);
  });
  await c.send("Log.enable");
  if (touch) await c.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  if (reduced) await c.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  /** Waits until an expression is true, and says whether it came true. */
  const until = async (expression, ms = 8000) => {
    for (const t = Date.now(); Date.now() - t < ms; await sleep(50)) if (await c.ev(`!!(${expression})`).catch(() => false)) return true;
    return false;
  };
  const go = async (to) => {
    await c.send("Page.navigate", { url: BASE + to });
    await sleep(300);
    return until(`${B}?.getAttribute("aria-label") && !document.querySelector("dana-new-year").hidden`, 20000);
  };
  const arrived = await go(path);
  // the middle of the tube, or of its mouth when it is put away
  const tube = () =>
    c.ev(`(() => { const s = ${S}, p = s.querySelector(".tip").getBoundingClientRect(), q = s.querySelector(".base").getBoundingClientRect(); const k = ${B}.classList.contains("away") ? 0.02 : 0.4; return [p.x + (q.x - p.x) * k, p.y + (q.y - p.y) * k]; })()`);
  const press = async (by = [0, 0], holdFor = 0) => {
    const [x, y] = await tube();
    await c.mouse("mouseMoved", x, y);
    await sleep(80);
    await c.mouse("mousePressed", x, y, { clickCount: 1 });
    await sleep(holdFor);
    for (let i = 1; i <= 6 && (by[0] || by[1]); i++) await c.mouse("mouseMoved", x + (by[0] * i) / 6, y + (by[1] * i) / 6);
    if (holdFor) await sleep(200);
    const during = await c.ev(`${S}.querySelector(".arm").style.getPropertyValue("--tilt")`);
    await c.mouse("mouseReleased", x + by[0], y + by[1], { clickCount: 1 });
    return during;
  };
  const key = async (k, code) => {
    const text = k === "Enter" ? "\r" : undefined;
    await c.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code: k, windowsVirtualKeyCode: code, text });
    await c.send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code: k, windowsVirtualKeyCode: code });
  };
  const said = () => c.ev(`${S}.querySelector(".status").textContent`);
  const dark = `document.querySelector("[data-over-page]")`;
  const away = `${B}.classList.contains("away")`;
  return { ...c, errors, arrived, go, until, press, key, said, dark, away, tube };
}

async function desk() {
  const v = await visit({});
  check("the hand arrives", v.arrived);
  check("the hat is on the portrait", await v.until('document.querySelector(".party-cat")?.dataset.ready === "true"'));
  // how much there is to see right of the portrait: a picture of nothing is a small file
  const beside = async () => {
    const [x, y, w] = await v.ev('(() => { const b = document.querySelector(".avatar").getBoundingClientRect(); return [b.x, b.y + scrollY, b.width]; })()');
    const shot = await v.send("Page.captureScreenshot", { format: "png", clip: { x: x + w * 1.3, y: y + w * 0.1, width: w * 0.5, height: w * 0.6, scale: 1 } });
    return shot.result.data.length;
  };
  const alone = await beside();
  await v.mouse("mouseMoved", 460, 150, { button: "none" });
  await sleep(900);
  const watched = await beside();
  check("the cat comes to look at a mouse", watched > alone * 3, [alone, watched]);
  await v.mouse("mouseMoved", 700, 700, { button: "none" });
  await sleep(1500);
  check("and hides when it has gone", (await beside()) < alone * 1.5, await beside());
  const [hx, hy] = await v.ev('(() => { const b = document.querySelector(".party-cat button").getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()');
  await v.mouse("mouseMoved", hx, hy);
  await v.mouse("mousePressed", hx, hy, { clickCount: 1 });
  await v.mouse("mouseReleased", hx, hy, { clickCount: 1 });
  await v.mouse("mouseMoved", 700, 700);
  await sleep(1300);
  check("a press on the hat brings it out to play", (await beside()) > alone * 3, await beside());
  await sleep(2600);

  await v.press();
  check("a press sends a firework up", await v.until(v.dark, 2000));
  check("and says which", (await v.said()) === "Champagne · Chrysanthemum", await v.said());
  const strip = () => v.ev('document.querySelector(".marquee-track").style.transform');
  await sleep(1500);
  const before = await strip();
  await sleep(300);
  check("the page under the night rests", (await strip()) === before);
  check("the night ends", await v.until(`!${v.dark}`, 4000));
  const tilt = await v.press([-20, -70], 320);
  check("a longer press takes aim", parseFloat(tilt) < -2 || parseFloat(tilt) > 2.5, tilt);
  check("and fires on release", await v.until(`${S}.querySelector(".status").textContent === "Rose · Heart"`, 2000), await v.said());
  await sleep(200);
  await v.press();
  await sleep(120);
  await v.press();
  check("quick presses wait in line", await v.until(`${S}.querySelector(".status").textContent === "Jade · Willow"`, 2500), await v.said());
  await v.until(`!${v.dark}`, 6000);
  await v.press([80, 4]);
  check("a push to the right puts it away", await v.until(v.away, 1000));
  check("without a shot", (await v.said()) === "Jade · Willow", await v.said());
  await sleep(600);
  await v.press();
  check("a press brings it back", await v.until(`!${v.away}`, 1000));
  await v.ev(`${B}.focus()`);
  await v.key("Escape", 27);
  check("Escape puts it away", await v.until(v.away, 1000));
  await v.key("Enter", 13);
  check("Enter brings it back", await v.until(`!${v.away}`, 1000));
  await v.key("ArrowLeft", 37);
  await v.key("ArrowLeft", 37);
  check("the arrow keys take aim", await v.until(v.dark, 1000));
  await v.key("Enter", 13);
  check("and Enter fires", await v.until(`${S}.querySelector(".status").textContent === "Violet · Star"`, 2000), await v.said());
  await v.until(`!${v.dark}`, 5000);
  await v.ev(`document.querySelector('a[href="/work"]').click()`);
  await v.until('location.pathname === "/work"');
  await sleep(800);
  check("one hand after a page change", (await v.ev('document.querySelectorAll("dana-new-year").length')) === 1);
  check("no errors", v.errors.length === 0, v.errors);
  v.close();
}

async function pages() {
  // what of the page is under the hand: under its mouth and sparks and everything right of them
  const clear = (margin) => `(() => { const p = ${S}.querySelector(".tip").getBoundingClientRect(); const d = { left: p.x - ${margin}, top: p.y - ${margin}, right: innerWidth, bottom: innerHeight }; const hit = [];
    const test = (b, what) => { if (b.width && b.right > d.left && b.left < d.right && b.bottom > d.top && b.top < d.bottom) hit.push(what); };
    const skip = ".roles-tip, .cursor-label, .poster-caption, .org-tip, .sr-only, .stories, .marquee, .party-cat, [aria-hidden=true]"; const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT); const range = document.createRange();
    while (walk.nextNode()) { const e = walk.currentNode.parentElement; if (!walk.currentNode.data.trim() || !e.checkVisibility({ opacityProperty: true }) || e.closest(skip)) continue; range.selectNodeContents(walk.currentNode); for (const b of range.getClientRects()) test(b, walk.currentNode.data.slice(0, 30)); }
    for (const e of document.querySelectorAll("main img, main svg, main a, main button")) if (e.checkVisibility() && !e.closest(".cursor-label, .roles-tip, .poster-caption, .stories, .marquee, .party-cat")) test(e.getBoundingClientRect(), e.tagName + " " + (e.className.baseVal ?? e.className));
    if (document.documentElement.scrollWidth > innerWidth) hit.push("wider than the screen"); return hit; })()`;
  const v = await visit({ width: 390, height: 844, mobile: true });
  for (const [path, width, height] of [["/", 320, 640], ["/", 390, 844], ["/", 768, 1024], ["/", 844, 390], ["/", 1100, 800], ["/work", 390, 844], ["/work/sipeta", 390, 844], ["/work/sipeta", 1000, 800], ["/mentoring/bri", 390, 844], ["/slides/genius-needs-a-brief", 390, 844]]) {
    await v.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: true });
    await v.go(path);
    const narrow = width <= 1060 || height <= 520;
    const seen = [];
    for (const y of [0, 700, 1e6]) {
      await v.ev(`scrollTo({ top: ${y}, behavior: "instant" })`);
      const away = narrow && y < 1e6;
      if (!(await v.until(`${v.away} === ${away}`, 3000))) seen.push(`${y}: ${away ? "out" : "away"}`);
      await sleep(650);
      seen.push(...(await v.ev(clear(away ? 0 : 34))));
    }
    check(`${width}x${height} ${path}: clear of the content, out under the footer`, seen.length === 0, seen);
  }
  await v.ev('scrollTo({ top: 600, behavior: "instant" })');
  await v.until(v.away);
  await sleep(600);
  await v.press();
  const came = await v.until(`!${v.away}`, 1000);
  await sleep(600);
  await v.press();
  check("called on a phone it comes and fires", came && (await v.until(v.dark, 2000)), came);
  check("and goes again by itself", await v.until(v.away, 7000));
  v.close();
  // on a touch screen the page itself is the night: iOS cuts a fixed cover off above and below its bars
  const t = await visit({ width: 390, height: 740, mobile: true, touch: true });
  const page = () => t.ev('JSON.stringify([getComputedStyle(document.documentElement).backgroundColor, getComputedStyle(document.body).backgroundColor, getComputedStyle(document.querySelector("main")).opacity, document.querySelector("meta[name=theme-color]").content])');
  await t.until(t.away);
  await sleep(600);
  const day = await page();
  const night = 'getComputedStyle(document.body).backgroundColor === getComputedStyle(document.documentElement).backgroundColor && parseInt(getComputedStyle(document.body).backgroundColor.slice(4)) < 8 && getComputedStyle(document.querySelector("main")).opacity < 0.05 && document.querySelector("meta[name=theme-color]").content !== "#ffffff"';
  await t.press();
  await t.until(`!${t.away}`);
  await sleep(600);
  await t.press();
  check("on a touch screen the whole page goes dark", await t.until(night, 3000), await page());
  await t.until(`!${t.dark}`, 5000);
  await sleep(100);
  check("and is as it was in the morning", (await page()) === day, [day, await page()]);
  await t.go("/work");
  await t.ev('scrollTo({ top: 1e6, behavior: "instant" })');
  await t.until(`!${t.away}`);
  await sleep(700);
  await t.press();
  await t.until(night, 3000);
  await t.ev(`document.querySelector('main a[href^="/work/"]').click()`);
  await t.until('location.pathname !== "/work"');
  await sleep(100);
  check("a page that comes in the night is dark too", await t.ev(night), await page());
  await t.until(`!${t.dark}`, 6000);
  await sleep(100);
  check("and light in the morning", (await page()) === day, [day, await page()]);
  t.close();
  const r = await visit({ reduced: true });
  await r.press();
  check("reduced motion: one still picture", await r.until(r.dark, 1500));
  check("and it is over soon", await r.until(`!${r.dark}`, 1500));
  check("no errors", r.errors.length === 0 && v.errors.length === 0, [...r.errors, ...v.errors]);
  r.close();
}
await Promise.all([desk(), pages()]);
console.log(failed ? `${failed} failed` : "all good");
process.exit(failed ? 1 : 0);
