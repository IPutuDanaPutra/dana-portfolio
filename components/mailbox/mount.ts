import { letter } from "@/lib/mailbox";
import { start } from "./controller";
import { markup } from "./markup";
import { dockPictures } from "./pictures";

const decoded = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {}); // a missing ornament must not keep the letter back
};

/** While a letter is out, the page behind it rests: not reachable, not scrolling, and nothing in it moves (whatever
 *  moves under the blurred veil has to be blurred again in every frame). Restores only what it changed itself. */
function createPageLock(host: HTMLElement) {
  let unlock: (() => void) | undefined;
  return (lock: boolean) => {
    if (lock && !unlock) {
      const { style } = document.documentElement;
      const rest = [...document.body.children].filter(
        (el): el is HTMLElement =>
          el instanceof HTMLElement &&
          el !== host &&
          !el.inert &&
          !el.matches("script, style, link"),
      );
      const moving = document
        .getAnimations()
        .filter((a) => a.timeline === document.timeline && a.playState === "running");
      rest.forEach((el) => (el.inert = true));
      moving.forEach((a) => a.pause());
      style.overflow = "hidden";
      style.scrollbarGutter = "stable"; // a classic scrollbar keeps its room, so the page does not jump sideways
      unlock = () => {
        rest.forEach((el) => (el.inert = false));
        moving.forEach((a) => a.play());
        style.overflow = "";
        style.scrollbarGutter = "";
      };
    } else if (!lock && unlock) {
      unlock();
      unlock = undefined;
    } else return;
    document.dispatchEvent(new Event("mailbox")); // the drifting strips stop and go with it (marquee-drive.tsx)
  };
}

/** Adds the mailbox to the page, in a shadow root so neither stylesheet reaches the other. Returns its removal. */
export function mountMailbox() {
  const host = document.createElement("dana-mailbox");
  const root = host.attachShadow({ mode: "open" });
  const lifecycle = new AbortController();
  const lockPage = createPageLock(host);
  let stop: (() => void) | undefined;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("./mailbox.css", import.meta.url).href;
  const styled = new Promise((done) => (link.onload = done));
  root.append(link);
  document.body.append(host);
  // the box, its seal and its ornaments arrive together, never piece by piece
  void Promise.all([styled, ...dockPictures(letter).map(decoded)]).then(() => {
    if (lifecycle.signal.aborted) return;
    const template = document.createElement("template");
    template.innerHTML = markup;
    root.append(template.content);
    stop = start({ root, letter, lockPage, signal: lifecycle.signal });
  });

  return () => {
    lifecycle.abort();
    stop?.();
    lockPage(false);
    host.remove();
  };
}
