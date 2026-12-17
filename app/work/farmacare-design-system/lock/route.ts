import { NextResponse } from "next/server";
import { DS_COOKIE, DS_PATH } from "@/lib/ds-access";

// "Lock now": clears the access cookie on this device (same attributes it was set with, so the browser drops it).
export async function POST() {
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(DS_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: DS_PATH,
    maxAge: 0,
  });
  return response;
}
