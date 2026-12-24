// Goes through the mailbox like a visitor, with real mouse and key events, and says what does not hold. About a minute.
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
  await v.click("#minimize");
  await sleep(500);
  check("it can be put away", (await v.focus()) === "restore");
  await v.send("Page.reload");
  await sleep(500);
  await v.until("profile", 20000);
  check("and stays away after a reload", await v.ev(`${S}.querySelector("#mailDock").inert`));
  await v.click("#restore");
  await sleep(600);
  check("and comes back", !(await v.ev(`${S}.querySelector("#mailDock").inert`)));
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
  const v = await visit({ width: 390, height: 844, mobile: true, path: "/work/sipeta" });
  // scrolls, and says whether the box ends up as it should: there (1) or gone (0)
  const at = async (y, want) => {
    await v.ev(`scrollTo({ top: ${y}, behavior: "instant" })`);
    let seen;
    for (let i = 0; i < 40 && seen !== want; i++, await sleep(100)) seen = await v.ev(`+getComputedStyle(${S}.querySelector("#mailDock")).opacity`);
    return seen === want;
  };
  const seen = [await at(0, 0), await at(900, 0), await at(1e6, 1)];
  check("a phone: only under the footer of a page", seen.every(Boolean), seen);
  await v.ev(`document.querySelector('main a.work-card').click()`);
  for (let i = 0; i < 50 && (await v.ev("location.pathname")) === "/work/sipeta"; i++) await sleep(100);
  const next = [await v.ev("location.pathname !== '/work/sipeta'"), await at(0, 0), await at(1e6, 1)];
  check("a phone: and on the next page", next.every(Boolean), next);
  await v.send("Page.navigate", { url: BASE + "/" });
  await sleep(500);
  await v.until("profile");
  await sleep(900);
  const home = [await at(0, 1), await at(900, 0), await at(500, 0), await at(0, 1)];
  check("a phone: and when the home page opens", home.every(Boolean), home);
  v.close();
}
async function sizes() {
for (const [width, height] of [[390, 844], [320, 568], [844, 390], [568, 320], [768, 1024], [1920, 1080]]) {
  const v = await visit({ width, height, mobile: width < 900, reduced: true });
  await v.click("#mailbox");
  await v.until("desk");
  const inside = (sel) =>
    v.ev(`${S}.querySelector("${sel}") && [...${S}.querySelectorAll("${sel}")].every((e) => { const b = e.getBoundingClientRect(); return b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight; })`);
  const desk = await inside(".stage, .actions, .tools button");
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
