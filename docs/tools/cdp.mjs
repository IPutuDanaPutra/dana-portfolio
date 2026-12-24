// Tiny headless-Chrome driver over CDP, for the measurement scripts next to it (see docs/COMPONENTS.md,
// "Measuring"). Node 22+ (global WebSocket and fetch). macOS Chrome by default; set CHROME for another path.
// Leftover Chromes make the machine slow and every number noisy: `pkill -f "user-data-dir=.*prof-"`.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

export const BASE = process.env.BASE ?? "http://localhost:3000";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ width = 1280, height = 900, dpr = 2, mobile = false, port = 9333 } = {}) {
  const dir = mkdtempSync(`${tmpdir()}/prof-`);
  const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const proc = spawn(
    chrome,
    ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, "--no-first-run", "--enable-gpu", "--hide-scrollbars", "about:blank"],
    { stdio: "ignore" },
  );
  let tab;
  for (let i = 0; i < 50 && !tab; i++) {
    try {
      tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
    if (!tab) await sleep(200);
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    } else listeners.forEach((f) => f(m));
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = ++id;
      pending.set(i, res);
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: dpr, mobile });
  /** Evaluates an expression in the page (awaits promises) and returns its value. */
  const ev = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  };
  /** PNG of a clip in PAGE coordinates (add scrollY to getBoundingClientRect().y). */
  const shot = async (file, clip) => {
    const r = await send("Page.captureScreenshot", { format: "png", clip: clip && { ...clip, scale: 1 } });
    writeFileSync(file, Buffer.from(r.result.data, "base64"));
  };
  const metrics = async () =>
    Object.fromEntries((await send("Performance.getMetrics")).result.metrics.map((m) => [m.name, m.value]));
  const mouse = (type, x, y, extra = {}) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", ...extra });
  const close = () => {
    try {
      ws.close();
    } catch {}
    proc.once("exit", () => rmSync(dir, { recursive: true, force: true, maxRetries: 5 })); // 20 to 50 MB each: they once filled the disk
    proc.kill();
  };
  return { send, ev, shot, metrics, mouse, close, listeners };
}
