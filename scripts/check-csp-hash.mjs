// Fails when the CSP style hash in proxy.ts no longer matches the CSS Glisse injects at runtime.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const lib = readFileSync("node_modules/glisse/dist/index.js", "utf8");
const proxy = readFileSync("proxy.ts", "utf8");
const literal = lib.match(/^var styles_default = ("(?:[^"\\\n]|\\.)*");$/m)?.[1];
if (literal === undefined) throw new Error("styles_default not found in glisse/dist/index.js");
const css = JSON.parse(literal); // the exact text glisse puts in its <style>
const hash = `sha256-${createHash("sha256").update(css).digest("base64")}`;
if (!proxy.includes(`"${hash}"`)) {
  console.error(`proxy.ts GLASS_CSS_HASH is out of date. Expected ${hash}`);
  process.exit(1);
}
console.log("CSP glass hash ok");
