import { NextResponse } from "next/server";
import { allow, clientKey } from "@/lib/rate-limit";
import { EMAIL } from "@/lib/site";

// "Request access": validates the form, then sends ONE email to the owner through Resend's HTTP API. Nothing is
// stored, and the visitor's details are never logged or put in a URL or an event. Needs RESEND_API_KEY in the
// host's environment (ACCESS_REQUEST_FROM is optional: "Name <address@verified-domain>"; without it Resend's
// test sender is used, which delivers only to the Resend account's own address). Without a key the form says it
// could not send and offers a mailto, so nobody is told "sent" when it was not.
const LIMIT = 3;
const WINDOW = 10 * 60_000;
const MAX = { name: 120, email: 200, organisation: 160, note: 1_000 };
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (ok: boolean, status: number, reason?: string) =>
  NextResponse.json({ ok, reason }, { status, headers: { "Cache-Control": "no-store" } });

const field = (body: Record<string, unknown>, name: keyof typeof MAX) => {
  const value = body[name];
  return typeof value === "string" ? value.trim().slice(0, MAX[name] + 1) : "";
};

export async function POST(request: Request) {
  if (!allow(`request:${clientKey(request)}`, LIMIT, WINDOW)) return reply(false, 429, "busy");

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return reply(false, 400, "invalid");
  }
  // A hidden field no person fills in: a bot gets a quiet "sent" and nothing happens.
  if (typeof body.website === "string" && body.website) return reply(true, 200);

  const name = field(body, "name");
  const email = field(body, "email");
  const organisation = field(body, "organisation");
  const note = field(body, "note");
  const tooLong =
    name.length > MAX.name ||
    email.length > MAX.email ||
    organisation.length > MAX.organisation ||
    note.length > MAX.note;
  if (!name || !organisation || !note || !EMAIL_SHAPE.test(email) || tooLong) {
    return reply(false, 400, "invalid");
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(false, 503, "unavailable");

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ACCESS_REQUEST_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [EMAIL],
      reply_to: email,
      subject: "Access request: Farmacare Design System",
      text: `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation}\n\n${note}\n`,
    }),
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);

  return sent?.ok ? reply(true, 200) : reply(false, 502, "unavailable");
}
