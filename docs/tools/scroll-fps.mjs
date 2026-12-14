// Scroll frame times and main-thread CPU per frame of a page, with the glass armed first (a mouse move).
//   node docs/tools/scroll-fps.mjs /mentoring/bri 1280        desktop
//   node docs/tools/scroll-fps.mjs / 390 4                     phone width, 4x CPU throttle
//   node docs/tools/scroll-fps.mjs / 1280 1 warm               warm first (images decoded, glass painted)
// Read p50/p95 (16.7 ms = 60 fps) and "over20" (frames longer than 20 ms). When the laptop is busy the rAF
// numbers inflate for everyone: compare against the same page with the piece hidden, and trust CPU per frame.
import { BASE, launch, sleep } from "./cdp.mjs";

const [path = "/", width = "1280", throttle = "1", warm] = process.argv.slice(2);
const c = await launch({ width: Number(width), dpr: 2, mobile: Number(width) < 600 });
await c.send("Performance.enable");
if (Number(throttle) > 1) await c.send("Emulation.setCPUThrottlingRate", { rate: Number(throttle) });
await c.send("Page.navigate", { url: BASE + path });
await sleep(3000);
await c.mouse("mouseMoved", 300, 300); // arms the glass (first sign of a visitor)
await sleep(3500);
if (warm)
  await c.ev(`(async()=>{for(let y=0;y<4000;y+=200){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0);await new Promise(r=>setTimeout(r,800))})()`);
const before = await c.metrics();
const r = JSON.parse(
  await c.ev(`(async()=>{
    const d=[];let last=performance.now(),y=0;const max=document.documentElement.scrollHeight-innerHeight;
    await new Promise(res=>{const tick=t=>{d.push(t-last);last=t;y+=14;scrollTo(0,Math.min(y,max));if(y<Math.min(max,3600))requestAnimationFrame(tick);else res()};requestAnimationFrame(tick)});
    d.shift();d.sort((a,b)=>a-b);const q=p=>d[Math.min(d.length-1,Math.floor(d.length*p))];
    return JSON.stringify({frames:d.length,p50:q(.5),p95:q(.95),max:d[d.length-1],over20:d.filter(x=>x>20).length});
  })()`),
);
const after = await c.metrics();
const per = (k) => (((after[k] - before[k]) * 1000) / r.frames).toFixed(2);
console.log(path, `${width}px`, `p50 ${r.p50.toFixed(1)} p95 ${r.p95.toFixed(1)} max ${r.max.toFixed(0)} over20 ${r.over20}/${r.frames}`, `| per frame: task ${per("TaskDuration")} ms, script ${per("ScriptDuration")} ms`);
c.close();
