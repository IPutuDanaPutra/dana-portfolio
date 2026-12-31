/** The glass pill that names every link of the site under the mouse (cursor-label.tsx) for a button in a shadow root. The
 *  pill listens on the document, where all that happens in the root looks like the host, so the host carries the name
 *  while the button is under the mouse. Returns the way to take the name back early (a push, a press). */
export function nameAtPointer(host: HTMLElement, button: HTMLElement, text: () => string) {
  const say = (type: "pointerover" | "pointerout", e?: PointerEvent) =>
    host.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        pointerType: e?.pointerType,
        clientX: e?.clientX,
        clientY: e?.clientY,
      }),
    );
  const forget = () => {
    if (host.dataset.cursorText === undefined) return;
    say("pointerout");
    delete host.dataset.cursorText;
  };
  button.addEventListener("pointerenter", (e) => {
    host.dataset.cursorText = text();
    say("pointerover", e);
  });
  button.addEventListener("pointerleave", forget);
  button.addEventListener("click", forget);
  return forget;
}
