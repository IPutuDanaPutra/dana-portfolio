import { letter } from "@/lib/mailbox";
import { start } from "./controller";
import { markup } from "./markup";
import { dockPictures } from "./pictures";

const decoded = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {}); // a missing ornament must not keep the letter back
};

/** While a letter is out, the page behind it rests: it does not scroll and nothing in it moves (whatever moves under the
 *  blurred veil has to be blurred again in every frame). Once the envelope lies still the page is `inert` as well; not
 *  before, because that restyles every element, 170 ms in the first moment of the flight. Until then the veil catches
 *  the pointer and the controller the Tab key. Restores only what it changed itself. */
function createPageLock(host: HTMLElement) {
  let wake: (() => void) | undefined;
  let free: (() => void) | undefined;
  return (hold: "none" | "rest" | "inert") => {
    if (hold !== "none" && !wake) {
      const { style } = document.documentElement;
      const moving = document
        .getAnimations()
        .filter((a) => a.timeline === document.timeline && a.playState === "running");
      const edges = document.querySelectorAll<HTMLElement>(".edge-fade");
      moving.forEach((a) => a.pause());
      edges.forEach((el) => (el.dataset.rest = ""));
      host.dataset.open = "";
      style.overflow = "hidden";
      style.scrollbarGutter = "stable"; // a classic scrollbar keeps its room, so the page does not jump sideways
      wake = () => {
        moving.forEach((a) => a.play());
        edges.forEach((el) => delete el.dataset.rest);
        delete host.dataset.open;
        style.overflow = "";
        style.scrollbarGutter = "";
      };
      document.dispatchEvent(new Event("mailbox")); // the drifting strips stop and go with it (marquee-drive.tsx)
    }
    if (hold === "inert" && !free) {
      const rest = [...document.body.children].filter(
        (el): el is HTMLElement =>
          el instanceof HTMLElement &&
          el !== host &&
          !el.inert &&
          !el.matches("script, style, link"),
      );
      rest.forEach((el) => (el.inert = true));
      free = () => rest.forEach((el) => (el.inert = false));
    }
    if (hold === "none" && wake) {
      free?.();
      wake();
      free = wake = undefined;
      document.dispatchEvent(new Event("mailbox"));
    }
  };
}

/** Adds the mailbox to the page, in a shadow root so neither stylesheet reaches the other. Returns its removal. */
export function mountMailbox() {
  const host = document.createElement("dana-mailbox");
  const root = host.attachShadow({ mode: "open" });
  const lifecycle = new AbortController();
  const lockPage = createPageLock(host);
  let stop: (() => void) | undefined;

  const sheets = [
    new URL("../glass/plate.css", import.meta.url).href, // the site's own glass, for the buttons
    new URL("./mailbox.css", import.meta.url).href,
  ];
  const styled = sheets.map((href) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    root.append(link);
    return new Promise((done) => (link.onload = done));
  });
  document.body.append(host);
  // the box, its seal and its ornaments arrive together, never piece by piece
  void Promise.all([...styled, ...dockPictures(letter).map(decoded)]).then(() => {
    if (lifecycle.signal.aborted) return;
    const template = document.createElement("template");
    template.innerHTML = markup;
    root.append(template.content);
    stop = start({ root, letter, lockPage, signal: lifecycle.signal });
  });

  return () => {
    lifecycle.abort();
    stop?.();
    lockPage("none");
    host.remove();
  };
}
