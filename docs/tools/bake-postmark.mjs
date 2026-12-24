// The postmark of the mailbox's envelope as a picture. Change the date in postmark.svg, then:
//   node docs/tools/bake-postmark.mjs dec-2026        writes public/assets/mailbox/postmark-dec-2026.webp
// and name the file in components/mailbox/markup.ts. A picture, because an SVG with text made the browser look its
// fonts up at the first click: 290 ms in which the mailbox could not move.
import { readFileSync, writeFileSync } from "node:fs";
import { launch } from "./cdp.mjs";

const svg = readFileSync(new URL("./postmark.svg", import.meta.url), "utf8");
const c = await launch({ width: 800, height: 600 });
const data = await c.ev(`(async () => {
  const img = new Image(620, 320);
  img.src = "data:image/svg+xml," + ${JSON.stringify(encodeURIComponent(svg))};
  await img.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: 620, height: 320 });
  canvas.getContext("2d").drawImage(img, 0, 0, 620, 320);
  return canvas.toDataURL("image/webp", 0.86);
})()`);
writeFileSync(
  new URL(`../../public/assets/mailbox/postmark-${process.argv[2]}.webp`, import.meta.url),
  Buffer.from(data.split(",")[1], "base64"),
);
c.close();
