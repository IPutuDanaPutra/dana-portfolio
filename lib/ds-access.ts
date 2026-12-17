import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { DS_PATH } from "./farmacare-pages";

export { DS_PATH };

// The gate of /work/farmacare-design-system/open. The password itself is nowhere in the repo: only its scrypt
// hash lives in the host's environment (DS_PASSWORD_HASH, made with docs/tools/hash-password.mjs). A correct
// password sets a signed, HttpOnly cookie; the open page and its pictures check that cookie on the server.

export const DS_COOKIE = "ds_access";
/** How long the password unlocks the open page on one device (the cookie's life). */
export const DS_COOKIE_DAYS = 7;

const hash = () => process.env.DS_PASSWORD_HASH;
const b64 = (buf: Buffer) => buf.toString("base64url");

/** `scrypt:<log2 N>:<r>:<p>:<salt>:<key>` (base64url), as docs/tools/hash-password.mjs writes it. */
export function passwordMatches(password: string): boolean {
  const stored = hash()?.split(":");
  if (stored?.length !== 6 || stored[0] !== "scrypt") return false;
  const [, logN, r, p, salt, key] = stored as [string, string, string, string, string, string];
  const expected = Buffer.from(key, "base64url");
  try {
    const derived = scryptSync(password, Buffer.from(salt, "base64url"), expected.length, {
      N: 2 ** Number(logN),
      r: Number(r),
      p: Number(p),
      maxmem: 256 * 1024 * 1024,
    });
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

// The cookie key comes from the stored hash, so changing the password signs everybody out.
const sign = (payload: string) => {
  const secret = hash();
  return secret ? b64(createHmac("sha256", `ds-cookie-v1:${secret}`).update(payload).digest()) : "";
};

/** A value for the cookie: an expiry and its signature. */
export function accessToken(): string {
  const expires = Date.now() + DS_COOKIE_DAYS * 86_400_000;
  return `${expires}.${sign(String(expires))}`;
}

export function tokenIsValid(token: string | undefined): boolean {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  const expected = sign(expires ?? "");
  if (!expected || !signature || Number(expires) < Date.now()) return false;
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** True when this request carries a valid access cookie. */
export async function hasAccess(): Promise<boolean> {
  return tokenIsValid((await cookies()).get(DS_COOKIE)?.value);
}
