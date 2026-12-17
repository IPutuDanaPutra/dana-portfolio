// A fixed-window counter per key, in memory. ponytail: each serverless instance counts on its own, so a determined
// client that is spread over instances gets a few more tries; move to a shared store (Vercel KV / Upstash)
// if the gate ever needs a hard limit. The password check is scrypt (slow) either way.
const windows = new Map<string, { count: number; resetAt: number }>();

/** Counts one hit for `key`; true while it is within `limit` per `windowMs`. */
export function allow(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (windows.size > 5_000) for (const [k, w] of windows) if (w.resetAt < now) windows.delete(k);
  const w = windows.get(key);
  if (!w || w.resetAt < now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  w.count += 1;
  return w.count <= limit;
}

/** Whether `key` still has tries left, without counting one (used to refuse a locked-out client early). */
export function remaining(key: string, limit: number): boolean {
  const w = windows.get(key);
  return !w || w.resetAt < Date.now() || w.count < limit;
}

/** The visitor's address as the platform reports it (Vercel sets x-forwarded-for itself). */
export const clientKey = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
