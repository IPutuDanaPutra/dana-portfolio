"use client";

import { SEASON } from "@/lib/season";
import { useWhenIdle } from "./when-idle";

const guest =
  SEASON === "new-year"
    ? () => import("./new-year/launcher").then((m) => m.mountLauncher)
    : () => import("./mailbox/mount").then((m) => m.mountMailbox);

/** What stands at the right edge of every page: the mailbox with a letter from Dana (lib/mailbox.ts), or at New Year the
 *  Roman candle (lib/season.ts). */
export function SeasonGuest() {
  useWhenIdle(guest);
  return null;
}
