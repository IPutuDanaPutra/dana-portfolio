"use client";

import type { FocusEvent, MouseEvent } from "react";
import { outbound } from "@/lib/analytics";
import { orgLabel } from "@/lib/content";
import { Icon } from "../icon";

/** An organization named inside a sentence: a link with the same speech-bubble tooltip as the logos of the home
 *  page's Organizations (favicon, name, site or @handle; CSS only, `.org-tip`). The bubble is centered on the
 *  word; so it never leaves its card, the script nudges it sideways when the pointer or focus arrives (the
 *  caret keeps pointing at the word). */
export function OrgText({ name, href, icon }: { name: string; href: string; icon: string }) {
  const fit = (e: MouseEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => {
    const link = e.currentTarget;
    const box = link.querySelector<HTMLElement>(".org-tip-box");
    const bounds = link.closest<HTMLElement>("[data-tip-bounds]");
    if (!box || !bounds) return;
    const { left: edge, right } = bounds.getBoundingClientRect();
    const { left, width } = link.getBoundingClientRect();
    const wide = box.offsetWidth;
    const start = left + width / 2 - wide / 2; // where the centered bubble would begin
    const gap = 8;
    const clamped = Math.max(edge + gap, Math.min(right - gap - wide, start));
    link.style.setProperty("--tip-shift", `${Math.round(clamped - start)}px`);
  };
  return (
    <a
      className="org-link org-text"
      href={href}
      target="_blank"
      rel="noopener"
      onMouseEnter={fit}
      onFocus={fit}
      {...outbound("slides", href, name)}
    >
      {name}
      <span className="org-tip" aria-hidden="true">
        <span className="org-tip-box">
          {/* eslint-disable-next-line @next/next/no-img-element -- 20px favicon */}
          <img src={icon} alt="" width={20} height={20} loading="lazy" decoding="async" />
          <span className="org-tip-text">
            <span className="org-tip-name">{name}</span>
            <span className="org-tip-link">
              {orgLabel(href)}
              <Icon name="arrow-up-right" />
            </span>
          </span>
        </span>
      </span>
    </a>
  );
}
