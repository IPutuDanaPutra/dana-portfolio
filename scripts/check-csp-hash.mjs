// Fails when the CSP style hash in proxy.ts no longer matches the vendored Liquid Glass CSS.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const layer = readFileSync("components/liquid-glass/glass-layer.tsx", "utf8");
const proxy = readFileSync("proxy.ts", "utf8");
const raw = layer.match(/export const GLASS_CSS = `([\s\S]*?)`\n/)?.[1];
if (raw === undefined) throw new Error("GLASS_CSS not found in glass-layer.tsx");
const css = new Function(`return \`${raw}\``)(); // trusted: vendored file in this repo
const hash = `sha256-${createHash("sha256").update(css).digest("base64")}`;
if (!proxy.includes(`"${hash}"`)) {
  console.error(`proxy.ts GLASS_CSS_HASH is out of date. Expected ${hash}`);
  process.exit(1);
}
console.log("CSP glass hash ok");
