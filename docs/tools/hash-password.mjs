// Makes the value of DS_PASSWORD_HASH (the gate of /work/farmacare-design-system/open) from a password.
// The password is read from standard input, never from an argument, so it stays out of the shell history:
//   read -s PW; printf %s "$PW" | node docs/tools/hash-password.mjs; unset PW
// Put the printed line in the host's environment variables (Vercel: Production, marked sensitive). Never in a file
// of the repo. Changing it signs everybody out. The format is read by lib/ds-access.ts.
import { randomBytes, scryptSync } from "node:crypto";

const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const password = Buffer.concat(chunks).toString("utf8").replace(/\r?\n$/, "");
if (!password) {
  console.error("No password on standard input.");
  process.exit(1);
}
const LOG_N = 15;
const salt = randomBytes(16);
const key = scryptSync(password, salt, 64, { N: 2 ** LOG_N, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
console.log(`scrypt:${LOG_N}:8:1:${salt.toString("base64url")}:${key.toString("base64url")}`);
