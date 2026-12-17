import type { ReactNode } from "react";
import { CursorLabel } from "../cursor-label";
import { EdgeFade } from "../edge-fade";
import { SiteFooter } from "../site-footer";
import { BackButton } from "../work/back-button";
import { GlanceRow } from "./blocks";
import type { Glance } from "@/lib/farmacare-pages";
import "./project.css";

/** The frame of a project page: edge fades, a thin reading-progress line (scroll-driven CSS, no script), the back
 *  button, eyebrow, H1, lede and the at-a-glance row, then the page, then the footer. */
export function ProjectPage({
  back,
  eyebrow,
  title,
  lede,
  glance,
  children,
}: {
  back: { href: string; label: string; history?: boolean };
  eyebrow: string;
  title: string;
  lede: string;
  glance: Glance;
  children: ReactNode;
}) {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <div className="pj-progress" aria-hidden="true" />
      <main className="pj">
        <header className="pj-col">
          <BackButton href={back.href} label={back.label} history={back.history} />
          <p className="pj-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="pj-lede">{lede}</p>
          <GlanceRow items={glance} />
        </header>
        {children}
        <div className="pj-col">
          <SiteFooter />
        </div>
        <CursorLabel />
      </main>
    </>
  );
}
