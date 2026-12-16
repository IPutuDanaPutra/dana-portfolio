// How loud the paper sounds are, measured at the output with an analyser (no speakers needed): the story
// cards' slide on the home page and a polaroid drag on the case study. Levels since 2026-12-16: slide 0.08 to 0.11,
// drag about 0.05, set-down 0.06 to 0.09 (the glass tick is 0.07); the old, quieter levels were too soft to hear.   node docs/tools/sound-level.mjs
import { BASE, launch, sleep } from "./cdp.mjs";

const c = await launch({ dpr: 1 });
await c.send("Page.addScriptToEvaluateOnNewDocument", {
  source: `(()=>{const orig=AudioNode.prototype.connect;window.__peak=0;window.__sq=0;
    AudioNode.prototype.connect=function(dest,...r){if(dest instanceof AudioDestinationNode){const ctx=dest.context;
      if(!window.__an||window.__an.context!==ctx){const an=ctx.createAnalyser();an.fftSize=1024;orig.call(an,dest);window.__an=an;const buf=new Float32Array(1024);
        const poll=()=>{an.getFloatTimeDomainData(buf);let p=0,s=0;for(const v of buf){const a=Math.abs(v);if(a>p)p=a;s+=v*v}window.__peak=Math.max(window.__peak,p);window.__sq=Math.max(window.__sq,Math.sqrt(s/buf.length));setTimeout(poll,15)};poll()}
      return orig.call(this,window.__an,...r)}return orig.call(this,dest,...r)}})()`,
});
const level = async (label) =>
  console.log(label.padEnd(22), await c.ev(`JSON.stringify({peak:+window.__peak.toFixed(3),rms:+window.__sq.toFixed(3)})`));
const reset = () => c.ev(`window.__peak=0;window.__sq=0`);

await c.send("Page.navigate", { url: `${BASE}/` });
await sleep(3000);
await c.mouse("mousePressed", 50, 300, { clickCount: 1 }); // browsers keep audio locked until a click
await c.mouse("mouseReleased", 50, 300, { clickCount: 1 });
await sleep(500);
await c.ev(`document.querySelector('.stories').scrollIntoView({block:'center'})`);
await sleep(1500);
await reset();
const t = JSON.parse(await c.ev(`JSON.stringify(document.querySelector('.stories-track').getBoundingClientRect())`));
await c.mouse("mouseMoved", t.x + t.width / 2, t.y + 100);
await sleep(900);
await level("stories paper slide");

await c.send("Page.navigate", { url: `${BASE}/mentoring/bri` });
await sleep(3000);
await reset();
const p = JSON.parse(await c.ev(`JSON.stringify(document.querySelectorAll('.polaroid')[1].getBoundingClientRect())`));
const x = p.x + p.width / 2, y = p.y + p.height / 2;
await c.mouse("mousePressed", x, y, { clickCount: 1 });
for (let i = 1; i <= 24; i++) {
  await c.mouse("mouseMoved", x + i * 10, y + i * 2);
  await sleep(16);
}
await level("polaroid fast drag");
await c.mouse("mouseReleased", x + 240, y + 48, { clickCount: 1 });
await sleep(400);
await level("set down (cumulative)");
c.close();
