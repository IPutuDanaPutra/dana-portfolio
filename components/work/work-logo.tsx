"use client";

import { Plate } from "../glass-plate";
import { useGlassArmed } from "../use-glass-armed";
import type { WorkLogo as Logo } from "@/lib/work";

/** The organization's wordmark on a chip of Liquid Glass, top left of a work card's cover (the story cards' chip,
 *  one logo). Decorative here: the card's title and page say who it is for. */
export function WorkLogo({ logo }: { logo: Logo }) {
  const [armed] = useGlassArmed();
  return (
    <span className="work-logo">
      <Plate armed={armed} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img src={logo.src} alt="" width={logo.width} height={logo.height} decoding="async" />
    </span>
  );
}
