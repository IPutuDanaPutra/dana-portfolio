import { useEffect } from "react";
import { later } from "@/components/warm-images";

/** Mounts something that is not the page itself once the page has loaded and the browser is idle, from a chunk of its
 *  own, so it costs the page's loading nothing. `load` imports the chunk and gives its mount function, which returns
 *  the removal. It has to stay the same function. */
export function useWhenIdle(load: () => Promise<() => () => void>) {
  useEffect(() => {
    let live = true;
    let remove: (() => void) | undefined;
    const start = () =>
      later(() => {
        void load().then((mount) => {
          if (live) remove = mount();
        });
      });
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      live = false;
      removeEventListener("load", start);
      remove?.();
    };
  }, [load]);
}
