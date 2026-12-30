const EVENT = "over-page";

/** Something of the season lies over the page (an open letter, the night of the fireworks). What moves on the page
 *  under it rests meanwhile: the poster strip, the hat, the cat. */
export function coverPage(host: HTMLElement, on: boolean) {
  host.toggleAttribute("data-over-page", on);
  document.dispatchEvent(new Event(EVENT));
}
export const pageIsCovered = () => !!document.querySelector("[data-over-page]");
export function onPageCovered(listen: () => void, signal?: AbortSignal) {
  document.addEventListener(EVENT, listen, { signal });
  return () => document.removeEventListener(EVENT, listen);
}
