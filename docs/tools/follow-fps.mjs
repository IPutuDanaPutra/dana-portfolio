// Frame times while the mouse moves over each home-page piece of glass that follows it: the roles tooltip,
// the cursor pill (a link of Experiments) and the poster caption. Expect p50 and p95 at 16.7 ms and 0 over20.
//   node docs/tools/follow-fps.mjs
import { BASE, launch, sleep } from "./cdp.mjs";

const scenarios = [
  ["roles tooltip", ".roles p"],
  ["cursor pill", ".item-title"],
  ["poster caption", ".poster-hit"],
];
for (const [name, selector] of scenarios) {
  const c = await launch();
  await c.send("Performance.enable");
  await c.send("Page.navigate", { url: `${BASE}/` });
  await sleep(3000);
  await c.mouse("mouseMoved", 40, 40);
  await sleep(2500);
  await c.ev(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
  await sleep(1200);
  const box = JSON.parse(
    await c.ev(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return JSON.stringify({x:b.x+b.width/2,y:b.y+b.height/2,w:b.width})})()`),
  );
  await c.mouse("mouseMoved", box.x, box.y);
  await sleep(800);
  await c.ev(`window.__d=[];(()=>{let last=performance.now();const tick=t=>{window.__d.push(t-last);last=t;window.__raf=requestAnimationFrame(tick)};window.__raf=requestAnimationFrame(tick)})()`);
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 4;
    await c.mouse("mouseMoved", box.x + Math.cos(t) * Math.min(40, box.w / 3), box.y + Math.sin(t) * 6);
    await sleep(16);
  }
  const d = JSON.parse(await c.ev(`cancelAnimationFrame(window.__raf);JSON.stringify(window.__d.slice(2))`)).sort((a, b) => a - b);
  const q = (p) => d[Math.min(d.length - 1, Math.floor(d.length * p))];
  console.log(name.padEnd(16), `p50 ${q(0.5).toFixed(1)} p95 ${q(0.95).toFixed(1)} max ${d[d.length - 1].toFixed(1)} over20 ${d.filter((x) => x > 20).length}/${d.length}`);
  c.close();
  await sleep(300);
}
