"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { DS_FRAMEWORK_PATH, DS_OPEN_PATH, DS_PATH } from "@/lib/farmacare-pages";
import { EMAIL } from "@/lib/site";

// The access card of the locked brief and, from its "Request access" link, the request sheet (a native
// <dialog>: Escape closes it, focus goes in and comes back to the link). The password is checked on the
// server (app/work/farmacare-design-system/unlock); it is never kept, logged or sent anywhere else.

const WRONG = "That password does not match. Try again, or request access.";
type Sheet = "form" | "sending" | "sent";

const Arrow = () => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3.5 9h11M10 4.5 14.5 9 10 13.5" />
  </svg>
);

export function AccessGate() {
  const [wrong, setWrong] = useState(false);
  const pending = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [sheet, setSheet] = useState<Sheet>("form");
  const [failed, setFailed] = useState(false);

  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    if (!password) return setWrong(true);
    if (pending.current) return;
    pending.current = true;
    try {
      const res = await fetch(`${DS_PATH}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) return window.location.assign(DS_OPEN_PATH);
    } catch {}
    pending.current = false;
    setWrong(true);
  }

  async function request(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setFailed(false);
    setSheet("sending");
    try {
      const res = await fetch(`${DS_PATH}/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) return setSheet("sent");
    } catch {}
    setFailed(true);
    setSheet("form");
  }

  const open = () => {
    setSheet("form");
    setFailed(false);
    dialog.current?.showModal();
  };

  return (
    <>
      <section className="pj-access" id="access" aria-labelledby="access-title">
        <div className="pj-access-head">
          <span className="pj-round" aria-hidden="true">
            <svg
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3.75" y="7.75" width="10.5" height="7" rx="1.75" />
              <path d="M6 7.75V5.5a3 3 0 0 1 6 0v2.25" />
            </svg>
          </span>
          <div>
            <h3 id="access-title">Explore the live system</h3>
            <p>Team access only.</p>
          </div>
        </div>
        <p className="pj-access-text">
          Enter the password I shared with you. No password yet? Ask me for access.
        </p>
        <form onSubmit={unlock} noValidate>
          <label htmlFor="ds-password">Password</label>
          <div className="pj-access-row">
            <input
              id="ds-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter password"
              aria-invalid={wrong || undefined}
              aria-describedby={wrong ? "ds-password-error" : undefined}
              onChange={() => wrong && setWrong(false)}
            />
            <button className="pj-pill" type="submit" data-cursor-text="Open the system">
              Open the system
            </button>
          </div>
          {/* a calm line, never a lockout or a counter; it stays in the page so a screen reader hears it */}
          <p className="pj-error" id="ds-password-error" role="alert" hidden={!wrong}>
            {wrong ? WRONG : null}
          </p>
        </form>
        <div className="pj-access-foot">
          <span>Do not have one?</span>
          <button
            type="button"
            className="pj-link"
            onClick={open}
            data-cursor-text="Request access"
          >
            Request access
            <Arrow />
          </button>
        </div>
      </section>

      <dialog
        ref={dialog}
        className="pj-sheet"
        aria-labelledby="sheet-title"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <button
          type="button"
          className="pj-round pj-sheet-close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 4l10 10M14 4 4 14" />
          </svg>
        </button>
        {sheet === "sent" ? (
          <div className="pj-sent">
            <span className="pj-check" aria-hidden="true">
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m4.5 9.5 3 3 6-7" />
              </svg>
            </span>
            <h2 id="sheet-title">Request sent</h2>
            <p>
              Thank you. I will reply to your email. In the meantime, the full story behind the
              system is open.
            </p>
            <div className="pj-sheet-actions">
              <Link className="pj-pill" href={DS_FRAMEWORK_PATH}>
                Read the case study
              </Link>
              <button
                type="button"
                className="pj-pill"
                data-tone="light"
                onClick={() => dialog.current?.close()}
              >
                Back to project
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={request}>
            <h2 id="sheet-title">Request access</h2>
            <p className="pj-sheet-lede">
              Tell me who you are and what you would like to do with the system. I will reply by
              email.
            </p>
            <label htmlFor="rq-name">Name</label>
            <input
              id="rq-name"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              required
              maxLength={120}
            />
            <label htmlFor="rq-email">Work email</label>
            <input
              id="rq-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              required
              maxLength={200}
            />
            <label htmlFor="rq-org">Organisation</label>
            <input
              id="rq-org"
              name="organisation"
              autoComplete="organization"
              placeholder="Where you work"
              required
              maxLength={160}
            />
            <label htmlFor="rq-note">What would you like to do with it?</label>
            <textarea
              id="rq-note"
              name="note"
              rows={4}
              placeholder="A short note is enough."
              required
              maxLength={1000}
            />
            {/* a field no person sees: a bot that fills it gets a quiet "sent" and nothing is mailed */}
            <input
              className="pj-honey"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            {failed ? (
              <p className="pj-error" role="alert">
                I could not send this. Please email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            ) : null}
            <div className="pj-sheet-actions">
              <button className="pj-pill" type="submit" aria-busy={sheet === "sending"}>
                Send request
              </button>
              <button
                type="button"
                className="pj-pill"
                data-tone="light"
                onClick={() => dialog.current?.close()}
              >
                Cancel
              </button>
            </div>
            <p className="pj-foot">I use these details only to reply to you.</p>
          </form>
        )}
      </dialog>
    </>
  );
}
