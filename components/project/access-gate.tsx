"use client";

import { useRef, useState, type FormEvent } from "react";
import { DS_COOKIE_DAYS, DS_OPEN_PATH, DS_PATH } from "@/lib/farmacare-pages";

// The access card of the locked brief: one password field. The password is checked on the server
// (app/work/farmacare-design-system/unlock); it is never kept, logged or sent anywhere else. Nobody asks for access
// here: the line above the card sends whoever has no password to the open case study under it.

const WRONG = "That password does not match. Please check it and try again.";

const icon = {
  viewBox: "0 0 18 18",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function AccessGate() {
  const [wrong, setWrong] = useState(false);
  const [shown, setShown] = useState(false);
  const pending = useRef(false);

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

  return (
    <section className="pj-access" id="access" aria-labelledby="access-title">
      <div className="pj-access-head">
        <span className="pj-round" aria-hidden="true">
          <svg {...icon}>
            <rect x="3.75" y="7.75" width="10.5" height="7" rx="1.75" />
            <path d="M6 7.75V5.5a3 3 0 0 1 6 0v2.25" />
          </svg>
        </span>
        <div>
          <h3 id="access-title">Password protected</h3>
          <p>Enter the password you received to open the live system.</p>
        </div>
      </div>
      <form onSubmit={unlock} noValidate>
        <label htmlFor="ds-password">Password</label>
        <div className="pj-access-row">
          <div className="pj-access-field">
            <input
              id="ds-password"
              name="password"
              type={shown ? "text" : "password"}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Enter password"
              aria-invalid={wrong || undefined}
              aria-describedby={wrong ? "ds-password-error" : undefined}
              onChange={() => wrong && setWrong(false)}
            />
            <button
              type="button"
              className="pj-reveal"
              aria-label={shown ? "Hide password" : "Show password"}
              aria-pressed={shown}
              onClick={() => setShown(!shown)}
            >
              <svg {...icon}>
                <path d="M1.75 9S4.5 4 9 4s7.25 5 7.25 5-2.75 5-7.25 5S1.75 9 1.75 9Z" />
                <circle cx="9" cy="9" r="2.1" />
                {shown ? <path d="M3 15 15 3" /> : null}
              </svg>
            </button>
          </div>
          <button className="pj-pill" type="submit" data-cursor-text="Unlock">
            Unlock
          </button>
        </div>
        {/* one slot under the field: how long it stays unlocked, or (never both) the calm error */}
        <p className="pj-help" hidden={wrong}>
          Stays unlocked on this device for {DS_COOKIE_DAYS} days.
        </p>
        {/* a calm line, never a lockout or a counter; it stays in the page so a screen reader hears it */}
        <p className="pj-error" id="ds-password-error" role="alert" hidden={!wrong}>
          {wrong ? WRONG : null}
        </p>
      </form>
    </section>
  );
}
