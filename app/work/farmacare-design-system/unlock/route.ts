import { NextResponse } from "next/server";
import { accessToken, DS_COOKIE, DS_COOKIE_DAYS, DS_PATH, passwordMatches } from "@/lib/ds-access";
import { allow, clientKey, remaining } from "@/lib/rate-limit";

// Checks the password on the server and sets the access cookie. Every refusal looks the same (a wrong password,
// no hash set, too many tries), and the password is never logged, stored or put in an event.
const TRIES = 5;
const WINDOW = 10 * 60_000;
const refuse = (status: number) =>
  NextResponse.json({ ok: false }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const key = `unlock:${clientKey(request)}`;
  if (!remaining(key, TRIES)) return refuse(429);

  let password: unknown;
  try {
    ({ password } = await request.json());
  } catch {
    return refuse(400);
  }
  if (typeof password !== "string" || !password || password.length > 200) return refuse(400);

  if (!passwordMatches(password)) {
    allow(key, TRIES, WINDOW); // only wrong tries count
    return refuse(401);
  }

  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(DS_COOKIE, accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: DS_PATH,
    maxAge: DS_COOKIE_DAYS * 86_400,
  });
  return response;
}
