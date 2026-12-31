// Goes through the mailbox (lib/season.ts: "christmas" or "everyday") like a visitor, with real mouse and key events, and says what does not hold. About a minute.
//   BASE=http://localhost:3000 node docs/tools/mailbox-check.mjs
import { BASE, launch, sleep } from "./cdp.mjs";

let failed = 0;
const check = (name, ok, seen = "") => {
  if (!ok) failed++;
  console.log(ok ? "ok  " : "FAIL", name, ok ? "" : JSON.stringify(seen));
};
const S = 'document.querySelector("dana-mailbox")?.shadowRoot';

async function visit({ path = "/", reduced = false, ...size }) {
  const c = await launch({ width: 1280, height: 800, dpr: 1, port: 9400 + Math.floor(Math.random() * 500), ...size });
  const errors = [];
  c.listeners.push((m) => {
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description);
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push(m.params.entry.text);
  });
  await c.send("Log.enable");
  if (reduced)
    await c.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await c.send("Page.navigate", { url: BASE + path });
  const scene = () => c.ev(`${S}?.querySelector("#surface")?.dataset.scene`).catch(() => undefined);
  const until = async (want, ms = 20000) => {
    for (const t = Date.now(); Date.now() - t < ms; await sleep(50)) if ((await scene()) === want) return true;
    return false;
  };
  const middle = (sel) =>
    c.ev(`(() => { const b = ${S}.querySelector("${sel}").getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
  const click = async (sel) => {
    const [x, y] = await middle(sel);
    await c.mouse("mouseMoved", x, y);
    await sleep(120);
    await c.mouse("mousePressed", x, y, { clickCount: 1 });
    await c.mouse("mouseReleased", x, y, { clickCount: 1 });
  };
  const key = async (k, code) => {
    const text = k === "Enter" ? "\r" : undefined;
    await c.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code: k, windowsVirtualKeyCode: code, text });
    await c.send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code: k, windowsVirtualKeyCode: code });
  };
  const focus = () => c.ev(`${S}.activeElement?.id ?? ""`);
  return { ...c, errors, scene, until, middle, click, key, focus, ready: await until("profile", 20000) };
}

async function letter() {
  const v = await visit({});
  check("the box arrives", v.ready);
  if (await v.ev('document.body.dataset.season === "christmas"')) {
    const hat = () => v.ev('document.querySelector(".santa-hat")?.dataset.ready === "true"');
    for (let i = 0; i < 50 && !(await hat()); i++) await sleep(100);
    check("the hat is on the portrait", await hat());
  }
  await sleep(900);
  await v.ev("scrollTo(0, 300)");
  await sleep(400);
  await v.click("#mailbox");
  check("a click sends the letter", await v.until("desk"), await v.scene());
  check("focus is on the envelope", (await v.focus()) === "envelope", await v.focus());
  check("the page behind rests", await v.ev('document.querySelector("main").inert && getComputedStyle(document.documentElement).overflow === "hidden"'));
  const strip = () => v.ev('document.querySelector(".marquee-track").style.transform');
  let still = false;
  for (let i = 0; i < 12 && !still; i++) {
    const before = await strip();
    await sleep(400);
    still = (await strip()) === before;
  }
  check("the poster strip stands still", still);
  await v.key("ArrowRight", 39);
  await sleep(1100);
  const bent = await v.ev(`[...${S}.querySelectorAll("img")].filter((i) => i.offsetWidth && i.naturalWidth && !i.matches(".stamp") && Math.abs(i.offsetWidth / i.offsetHeight / (i.naturalWidth / i.naturalHeight) - 1) > 0.04).map((i) => i.className + " " + i.offsetWidth + "x" + i.offsetHeight)`);
  check("no picture is squeezed", bent.length === 0, bent);
  check("an arrow key turns it over", (await v.ev(`${S}.querySelector("#cue").hidden`)) === true);
  const [x, y] = await v.middle(".stage");
  await v.mouse("mousePressed", x + 100, y);
  for (let i = 1; i <= 10; i++) await v.mouse("mouseMoved", x + 100 - i * 20, y);
  await v.mouse("mouseReleased", x - 100, y);
  await sleep(1100);
  check("a drag turns it back and does not open it", (await v.scene()) === "desk" && !(await v.ev(`${S}.querySelector("#cue").hidden`)));
  await v.click("#envelope");
  check("a press opens the letter", await v.until("reading"), await v.scene());
  const room = () =>
    v.ev(`(() => { const b = ${S}.querySelector("article").getBoundingClientRect(); return [b.top, innerHeight - b.bottom, b.left, innerWidth - b.right].map(Math.round); })()`);
  let fits = await room();
  for (let i = 0; i < 40 && fits.some((n) => n < 0); i++, fits = await room()) await sleep(100);
  check("the whole letter is on the screen", fits.every((n) => n >= 0), fits);
  check("in its handwriting", await v.ev('document.fonts.check("24px Caveat")'));
  await v.key("Escape", 27);
  check("Escape folds it and it goes home", await v.until("profile"), await v.scene());
  check("focus is back on the box", (await v.focus()) === "mailbox", await v.focus());
  check("the page is where it was", (await v.ev("Math.round(scrollY)")) === 300, await v.ev("scrollY"));
  check("the page is free again", await v.ev('!document.querySelector("main").inert && document.documentElement.style.overflow === ""'));
  check("it is marked as read", await v.ev(`localStorage.getItem("dana.mail.read.holiday-2027") === "1" || ${S}.querySelector("#mailbox").classList.contains("read")`));
  await v.key("Enter", 13);
  await sleep(500);
  await v.key("Escape", 27);
  check("Escape on the way out brings it home", (await v.until("return")) && (await v.until("profile")), await v.scene());
  const away = () => v.ev(`${S}.querySelector("#mailDock").inert`);
  // px between the box and the edge of the screen it slides into
  const out = () => v.ev(`Math.round(innerWidth - ${S}.querySelector("#mailDock").getBoundingClientRect().left)`);
  const settled = async () => { for (let a = -1, b = await out(); a !== b; ) { a = b; await sleep(250); b = await out(); } return out(); };
  const full = await settled();
  const push = async (sel, by) => {
    const [x, y] = await v.middle(sel);
    await v.mouse("mouseMoved", x, y);
    await v.mouse("mousePressed", x, y, { clickCount: 1 });
    for (let i = 1; i <= 8; i++) await v.mouse("mouseMoved", x + (by * i) / 8, y);
    await v.mouse("mouseReleased", x + by, y, { clickCount: 1 });
    return settled();
  };
  await v.click("#toggle");
  const peek = await settled();
  check("the bracket puts it away, its door looks out", (await away()) && peek > 24 && peek < full / 2.5, [peek, full]);
  check("focus is on what brings it back", (await v.focus()) === "toggle", await v.focus());
  await v.send("Page.reload");
  await sleep(500);
  await v.until("profile", 20000);
  check("and stays away after a reload", (await settled()) === peek && (await away()), await out());
  await v.click("#toggle");
  check("and comes back", (await settled()) === full && !(await away()), await out());
  check("a small push springs back", (await push("#mailbox", 12)) === full && (await v.scene()) === "profile", await out());
  check("a push to the right puts it away and opens nothing", (await push("#mailbox", 90)) === peek && (await v.scene()) === "profile", await out());
  check("a pull to the left brings it back", (await push("#toggle", -90)) === full, await out());
  await v.ev(`${S}.querySelector("#toggle").focus()`);
  await v.key("ArrowRight", 39);
  check("the right arrow puts it away", (await settled()) === peek, await out());
  await v.key("ArrowLeft", 37);
  check("the left arrow brings it back", (await settled()) === full, await out());
  await v.ev(`document.querySelector('a[href="/work"]').click()`);
  await sleep(2500);
  check("one box after a page change", (await v.ev("location.pathname")) === "/work" && (await v.ev('document.querySelectorAll("dana-mailbox").length')) === 1);
  check("no errors", v.errors.length === 0, v.errors);
  v.close();
}
async function still() {
  const v = await visit({ reduced: true, path: "/work/sipeta" });
  const t = Date.now();
  await v.click("#mailbox");
  await v.until("desk");
  await v.click("#cue");
  check("reduced motion: the letter is simply there", (await v.until("reading")) && Date.now() - t < 5000, Date.now() - t);
  await v.click("#close");
  check("and simply gone", await v.until("profile", 4000), await v.scene());
  check("no errors", v.errors.length === 0, v.errors);
  v.close();
}
async function phone() {
  // on a narrow page the box looks out from the empty margin, and comes out under the footer: never over the content
  const clear = `(() => { const b = ${S}.querySelector("#mailDock").getBoundingClientRect(); const d = { left: b.left + b.width * 0.04, right: innerWidth, top: b.top, bottom: b.bottom }; const hit = []; const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT); const range = document.createRange();
    const test = (b, what) => { if (b.width && b.right > d.left && b.left < d.right && b.bottom > d.top && b.top < d.bottom) hit.push(what); };
    while (walk.nextNode()) { const e = walk.currentNode.parentElement; if (!walk.currentNode.data.trim() || !e.checkVisibility({ opacityProperty: true }) || e.closest(".roles-tip, .cursor-label, .poster-caption, .org-tip, .sr-only, .stories, .marquee, [aria-hidden=true]")) continue; range.selectNodeContents(walk.currentNode); for (const b of range.getClientRects()) test(b, walk.currentNode.data.slice(0, 30)); }
    for (const e of document.querySelectorAll("main img, main svg, main a, main button")) if (e.checkVisibility() && !e.closest(".cursor-label, .roles-tip, .poster-caption, .stories, .marquee")) test(e.getBoundingClientRect(), e.tagName + " " + e.className);
    return hit; })()`;
  const v = await visit({ width: 390, height: 844, mobile: true });
  const inert = () => v.ev(`${S}.querySelector("#mailDock").inert`);
  const go = async (y) => {
    await v.ev(`scrollTo({ top: ${y}, behavior: "instant" })`);
    for (let i = 0; i < 40 && (await inert()) !== y < 1e6; i++) await sleep(100);
    const at = () => v.ev(`${S}.querySelector("#mailDock").getBoundingClientRect().left`);
    for (let a = -1, b = NaN; a !== b; b = await at()) { a = b; await sleep(180); }
  };
  for (const [path, width] of [["/", 320], ["/", 390], ["/", 768], ["/work", 390], ["/work/sipeta", 390], ["/work/sipeta", 768], ["/mentoring/bri", 390], ["/slides/genius-needs-a-brief", 390]]) {
    await v.send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: true });
    await v.send("Page.navigate", { url: BASE + path });
    await sleep(500);
    await v.until("profile");
    const seen = [];
    for (const y of [0, 700, 1e6]) {
      await go(y);
      seen.push(...(await v.ev(clear)), ...((await inert()) === y < 1e6 ? [] : [`${y}: ${y < 1e6 ? "out" : "away"}`]));
    }
    check(`${width}px ${path}: clear of the content, out under the footer`, seen.length === 0, seen);
  }
  await go(600);
  await v.click("#toggle");
  await sleep(1200);
  const called = !(await inert());
  await go(700);
  check("called on a phone it comes, and leaves with the next scroll", called && (await inert()), called);
  v.close();
}
async function sizes() {
for (const [width, height] of [[390, 844], [320, 568], [844, 390], [568, 320], [768, 1024], [1920, 1080]]) {
  const v = await visit({ width, height, mobile: width < 900, reduced: true });
  if (await v.ev(`${S}.querySelector("#mailDock").inert`)) await v.click("#toggle");
  await v.click("#mailbox");
  await v.until("desk");
  const inside = (sel) =>
    v.ev(`${S}.querySelector("${sel}") && [...${S}.querySelectorAll("${sel}")].every((e) => { const b = e.getBoundingClientRect(); return b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight; })`);
  const desk = await inside(".stage, .actions, #exit");
  await v.click("#cue");
  await v.until("reading");
  await sleep(500);
  const size = await v.ev(`parseFloat(getComputedStyle(${S}.querySelector("article")).fontSize)`);
  check(`${width}x${height}: envelope, buttons and letter fit (handwriting ${size}px)`, desk && (await inside("article, #close")), desk);
  v.close();
}
}
// two browsers side by side; a third only slows the other two down
await Promise.all([letter().then(still), phone().then(sizes)]);
console.log(failed ? `${failed} failed` : "all good");
process.exitCode = failed ? 1 : 0;
