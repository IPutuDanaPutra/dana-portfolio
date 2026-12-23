"use client";

import { Fragment, useEffect, useId, useRef, type ReactNode } from "react";
import { bends, lensOf } from "./glass/lens";

// How far each colour is bent: red a little more than blue, which gives the rim its faint spectrum.
const SPECTRUM = [
  { name: "red", spread: 1.18, keep: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "green", spread: 1.09, keep: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "blue", spread: 1, keep: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
] as const;

/** The plate of Liquid Glass that fills its parent (the parent sets the rounded shape): a lens that bends, frosts and
 *  splits the live page at its rim, under a white veil and a sheen (`.lg-plate` in globals.css). The lens is an SVG
 *  displacement filter used as a `backdrop-filter`, so the compositor does the work; the map is drawn once per size.
 *  A plate that lies still on a picture takes a copy of it as `behind` instead: the lens bends the copy, which is drawn
 *  once and then costs nothing while the page scrolls. */
export function Plate({ behind }: { behind?: ReactNode }) {
  const id = useId().replace(/\W/g, "");
  const plate = useRef<HTMLDivElement>(null);
  const filter = useRef<SVGFilterElement>(null);

  useEffect(() => {
    const el = plate.current;
    const defs = filter.current;
    if (!el || !defs || !bends()) return;
    const fit = () => {
      const { offsetWidth: width, offsetHeight: height } = el;
      const lens = lensOf(width, height, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
      if (!lens) return;
      for (const node of [defs, defs.querySelector("feImage")]) {
        node?.setAttribute("width", String(width));
        node?.setAttribute("height", String(height));
      }
      defs.querySelector("feImage")?.setAttribute("href", lens.map);
      defs
        .querySelectorAll("feDisplacementMap")
        .forEach((node, i) =>
          node.setAttribute("scale", String(lens.reach * (SPECTRUM[i]?.spread ?? 1))),
        );
      el.style.setProperty("--lens", `url(#${id})`);
      el.dataset.lens = "";
    };
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, [id]);

  return (
    <div className="lg-plate" ref={plate} aria-hidden="true">
      <svg width="0" height="0">
        <filter
          id={id}
          ref={filter}
          x="0"
          y="0"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage x="0" y="0" preserveAspectRatio="none" result="map" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" edgeMode="duplicate" result="page" />
          {SPECTRUM.map(({ name, keep }) => (
            <Fragment key={name}>
              <feDisplacementMap
                in="page"
                in2="map"
                xChannelSelector="R"
                yChannelSelector="G"
                result={`${name}-bent`}
              />
              <feColorMatrix in={`${name}-bent`} values={keep} result={name} />
            </Fragment>
          ))}
          <feBlend in="red" in2="green" mode="screen" result="warm" />
          <feBlend in="warm" in2="blue" mode="screen" result="light" />
          <feColorMatrix in="light" type="saturate" values="1.4" />
        </filter>
      </svg>
      {behind ? <div className="lg-behind">{behind}</div> : null}
    </div>
  );
}

/** The same plate for a piece that lies still on the white page (the back button of /work, the dots): nothing to bend. */
export function StillPlate() {
  return <div className="lg-plate" aria-hidden="true" />;
}
