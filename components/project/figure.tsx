import { DS_OPEN_PATH, type Pic } from "@/lib/farmacare-pages";
import type { Viewable } from "../work/image-viewer";

/** Where the baked files of a picture are served from (without the width and the extension). */
export const picBase = (pic: Pic) =>
  pic.locked ? `${DS_OPEN_PATH}/img/${pic.file}` : `/assets/work/${pic.file}`;
const alt = (pic: Pic) => pic.caption ?? pic.alt ?? "";

/** The images of a page, in reading order, for the image viewer (it opens the full-size export). */
export const viewable = (slug: string, title: string, pics: readonly Pic[]): Viewable => ({
  slug,
  title,
  images: pics.map((pic) => ({
    src: `${picBase(pic)}-full.webp`,
    alt: alt(pic),
    caption: pic.caption ?? pic.alt ?? "",
  })),
});

/** A figure of the page: the picture (AVIF, WebP fallback, 960 and 1920 wide) in a 20px frame with the gentle site
 *  shadow, then the caption. The caption is also its alt text. On phones a round button at the top right opens the
 *  full-size image in the viewer (`list` is the page's `viewable` order, `slug` its name there); on desktop the
 *  figure is not a button. */
export function Figure({
  pic,
  slug,
  list,
  priority,
  size = "wide",
  expand = size !== "half",
}: {
  pic: Pic;
  slug: string;
  /** The page's figures in the viewer's order. */
  list: readonly Pic[];
  priority?: boolean;
  /** `wide`: 912px; `column`: the text column (644px); `half`: half of the wide column (a decision's picture). */
  size?: "wide" | "column" | "half";
  /** The phone's expand button (not for a card-sized picture or a decorative one). */
  expand?: boolean;
}) {
  const base = picBase(pic);
  const sizes = {
    wide: "(min-width: 960px) 912px, calc(100vw - 24px)",
    column: "(min-width: 692px) 644px, calc(100vw - 40px)",
    half: "(min-width: 960px) 436px, calc(100vw - 40px)",
  }[size];
  const set = (ext: string) => `${base}-960.${ext} 960w, ${base}-1920.${ext} 1920w`;
  return (
    <figure className="pj-figure" data-size={size}>
      <div className="pj-frame">
        <picture>
          <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
          <img
            src={`${base}-960.webp`}
            srcSet={set("webp")}
            sizes={sizes}
            alt={alt(pic)}
            width={1920}
            height={Math.round((1920 * pic.h) / pic.w)}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
          />
        </picture>
        {expand ? (
          <button
            type="button"
            className="pj-expand"
            aria-label="Open image"
            data-work-image={slug}
            data-image-n={list.indexOf(pic) + 1}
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
              <path d="M10.5 3.5h4v4M7.5 14.5h-4v-4M14.5 3.5 10 8M3.5 14.5 8 10" />
            </svg>
          </button>
        ) : null}
      </div>
      {pic.caption ? <figcaption>{pic.caption}</figcaption> : null}
    </figure>
  );
}

/** The viewer's starting point from the page's query (`?project=<slug>&image=<n>`), or none. */
export function viewerStart(
  query: { project?: string | string[]; image?: string | string[] },
  slug: string,
) {
  const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value);
  return first(query.project) === slug
    ? { slug, n: Number.parseInt(first(query.image) ?? "1", 10) || 1 }
    : null;
}
