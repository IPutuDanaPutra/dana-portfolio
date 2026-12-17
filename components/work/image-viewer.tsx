"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { WorkImage } from "@/lib/work";
import "./image-viewer.css";

const SWIPE = 40; // px of horizontal travel that counts as a swipe

export type Viewable = { slug: string; title: string; images: WorkImage[] };

/** The figures of a project page in a full-screen modal (a native `<dialog>`: it traps focus, takes Escape, makes
 *  the page inert and gives focus back). The expand button of a figure (`data-work-image="<slug>"`,
 *  `data-image-n="<n>"`, shown on phones) opens it at that figure. The URL follows the visitor
 *  (`?project=&image=`, replaceState) so an image can be linked, and loses both when it closes. Arrow keys,
 *  buttons and swipe go through the images; the next one is fetched ahead. */
export function ImageViewer({
  projects,
  initial,
}: {
  projects: Viewable[];
  initial: { slug: string; n: number } | null;
}) {
  const [view, setView] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const swipeFrom = useRef<number | null>(null);

  const project = view ? projects.find((p) => p.slug === view.slug) : undefined;
  const total = project?.images.length ?? 0;
  const n = view ? Math.min(total, Math.max(1, view.n)) : 0;
  const image = project?.images[n - 1];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const link =
        e.target instanceof Element ? e.target.closest<HTMLElement>("[data-work-image]") : null;
      if (!link?.dataset.workImage) return;
      e.preventDefault();
      trigger.current = link;
      setView({ slug: link.dataset.workImage, n: Number(link.dataset.imageN) || 1 });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (project && !el.open) el.showModal();
    else if (!project && el.open) el.close();
  }, [project]);

  // The URL follows the image; the next one is fetched ahead
  useEffect(() => {
    if (!project) return;
    const url = new URL(location.href);
    url.searchParams.set("project", project.slug);
    url.searchParams.set("image", String(n));
    history.replaceState(null, "", url);
    const next = project.images[n];
    if (next) new Image().src = next.src;
  }, [project, n]);

  const go = (to: number) => {
    if (project) setView({ slug: project.slug, n: Math.min(total, Math.max(1, to)) });
  };

  // closed by Escape or the button: clean the URL and put focus back on the tile
  const onClose = () => {
    const url = new URL(location.href);
    url.searchParams.delete("project");
    url.searchParams.delete("image");
    history.replaceState(null, "", url);
    setView(null);
    (
      trigger.current ?? document.querySelector<HTMLElement>(`[data-work-image="${project?.slug}"]`)
    )?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(n - 1);
    else if (e.key === "ArrowRight") go(n + 1);
  };

  const onTouchEnd = (e: TouchEvent) => {
    const from = swipeFrom.current;
    swipeFrom.current = null;
    if (from === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? from) - from;
    if (Math.abs(dx) > SWIPE) go(n + (dx < 0 ? 1 : -1));
  };

  return (
    <dialog
      ref={dialog}
      className="work-viewer"
      aria-label={project ? `${project.title}, images` : "Project images"}
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      {project && image ? (
        <>
          <div className="vw-top">
            <span className="vw-count" aria-hidden="true">
              {n} / {total}
            </span>
            <button
              type="button"
              className="vw-btn"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l10 10M14 4 4 14" />
              </svg>
            </button>
          </div>
          <div className="vw-main">
            <button
              type="button"
              className="vw-btn prev"
              aria-label="Previous image"
              aria-disabled={n === 1}
              onClick={() => go(n - 1)}
            >
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 3.5 5.5 9 11 14.5" />
              </svg>
            </button>
            <div
              className="vw-stage"
              onTouchStart={(e) => (swipeFrom.current = e.touches[0]?.clientX ?? null)}
              onTouchEnd={onTouchEnd}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- the owner's original export */}
              <img src={image.src} alt={image.alt} width={1600} height={1000} decoding="async" />
            </div>
            <button
              type="button"
              className="vw-btn next"
              aria-label="Next image"
              aria-disabled={n === total}
              onClick={() => go(n + 1)}
            >
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 3.5 12.5 9 7 14.5" />
              </svg>
            </button>
          </div>
          <div className="vw-cap">
            <h2>{project.title}</h2>
            <p>{image.caption}</p>
          </div>
          <p className="sr-only" aria-live="polite">
            Image {n} of {total}
          </p>
        </>
      ) : null}
    </dialog>
  );
}
