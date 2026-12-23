// What a visitor sees while scrolling a page down and back up at a fast, steady pace on the real GPU: frames the
// compositor dropped, frames it had to show with parts still missing ("partial": late rendering), and gaps between
// animation frames. Prints one line per direction, and the longest main-thread tasks if any is over 50 ms.
//   node docs/tools/scroll-fps.mjs /                  a cold visit
//   node docs/tools/scroll-fps.mjs / warm             a second visit (shaders and pictures cached)
//   node docs/tools/scroll-fps.mjs / warm ".marquee{display:none!important}"     without a suspect (CSS), to find the cost
// Run it two or three times and compare variants at the same machine load (`uptime`): single runs swing.
import { BASE, launch, sleep } from "./cdp.mjs";

const [path = "/", mode = "cold", css] = process.argv.slice(2);
const c = await launch({ width: 1440, height: 800, dpr: 2 });
let events = [];
let ended = () => {};
c.listeners.push((m) => {
  if (m.method === "Tracing.dataCollected") events.push(...m.params.value);
  if (m.method === "Tracing.tracingComplete") ended();
});
await c.send("Page.setBypassCSP", { enabled: true });
if (css)
  await c.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `addEventListener("DOMContentLoaded",()=>{const s=document.createElement("style");s.textContent=${JSON.stringify(css)};document.head.append(s)})`,
  });
const visit = async () => {
  await c.send("Page.navigate", { url: BASE + path });
  await sleep(3500);
};
await visit();
if (mode === "warm") {
  await c.ev(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}})()`);
  await visit();
}
await c.mouse("mouseMoved", 720, 400);
const distance = await c.ev("document.documentElement.scrollHeight - innerHeight");
for (const [name, yDistance] of [["down", -distance], ["up", distance]]) {
  events = [];
  await c.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline", "benchmark", "cc"] } });
  await c.ev("window.__f=[];window.__on=true;(function t(p){requestAnimationFrame(n=>{if(p)__f.push(n-p);if(__on)t(n)})})()");
  await c.send("Input.synthesizeScrollGesture", { x: 720, y: 400, yDistance, speed: 2400, gestureSourceType: "mouse" });
  await sleep(300);
  const gaps = await c.ev("(__on=false,__f)");
  const done = new Promise((r) => (ended = r));
  await c.send("Tracing.end");
  await done;
  const states = {};
  for (const e of events) {
    const s = e.name === "PipelineReporter" && e.ph === "b" && (e.args?.chrome_frame_reporter ?? e.args?.frame_reporter)?.state;
    if (s) states[s] = (states[s] ?? 0) + 1;
  }
  const n = (k) => states[`STATE_${k}`] ?? 0;
  console.log(path, name.padEnd(4), `shown ${n("PRESENTED_ALL")} partial ${n("PRESENTED_PARTIAL")} dropped ${n("DROPPED")} | rAF ${gaps.length}, gaps over 50 ms: ${gaps.filter((g) => g > 50).length}, longest ${Math.round(Math.max(...gaps))} ms`);
  await sleep(1200);
}
c.close();
