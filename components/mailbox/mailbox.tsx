"use client";

import { useEffect } from "react";
import { later } from "@/components/warm-images";

/** The mailbox in the lower right corner with a letter from Dana (lib/mailbox.ts). It arrives once the page has loaded
 *  and the browser is idle, in a chunk of its own, so it costs the page's own loading nothing. */
export function Mailbox() {
  useEffect(() => {
    let live = true;
    let remove: (() => void) | undefined;
    const start = () =>
      later(() => {
        void import("./mount").then(({ mountMailbox }) => {
          if (live) remove = mountMailbox();
        });
      });
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      live = false;
      removeEventListener("load", start);
      remove?.();
    };
  }, []);
  return null;
}
