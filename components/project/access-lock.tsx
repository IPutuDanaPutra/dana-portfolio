"use client";

import { DS_COOKIE_DAYS, DS_PATH } from "@/lib/farmacare-pages";

/** The end of the open page: says how long this device stays unlocked and lets a visitor lock it now
 *  (a shared computer), which clears the cookie on the server and goes back to the brief. */
export function AccessLock() {
  async function lock() {
    try {
      await fetch(`${DS_PATH}/lock`, { method: "POST" });
    } catch {}
    window.location.assign(DS_PATH);
  }
  return (
    <p className="pj-col pj-lock">
      This device stays unlocked for {DS_COOKIE_DAYS} days.{" "}
      <button type="button" onClick={lock}>
        Lock now
      </button>
    </p>
  );
}
