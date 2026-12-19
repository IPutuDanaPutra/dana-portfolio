import Link from "next/link";
import { outbound } from "@/lib/analytics";
import {
  workCover,
  workCoverSet,
  workFrost,
  workHref,
  type Ratio,
  type WorkProject,
} from "@/lib/work";
import { Icon } from "../icon";

/** A project on the home page ("Selected work") and on /work, built like the deck cards and Mentoring stories:
 *  the whole cover on top (never cropped) that melts into the white through a frosted, noisy glass,
 *  and under it the title, a round ink arrow (Apple blue on hover). A project with an `impact` gets a black strip
 *  tucked under the card (same radius). The whole card is one link: the project page, or Behance in a new tab. */
export function WorkCard({
  project,
  ratio,
  size,
  level = 3,
  sizes,
  priority,
  note,
}: {
  project: WorkProject;
  ratio: Ratio;
  size: "wide" | "half";
  level?: 2 | 3;
  /** The `sizes` of the cover for the card's width. */
  sizes: string;
  /** The first picture of a page loads at once. */
  priority?: boolean;
  /** A line under the title. The cards of the home page and /work have none; a card that points at a secondary
   *  page (the framework, from the locked Design System page) may. */
  note?: string;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const href = workHref(project);
  const className = "work-card";
  const data = {
    "data-size": size,
    "data-impact": project.impact ? "" : undefined,
    "data-cursor-text": project.cursorText ?? "See details",
  };
  const body = (
    <>
      <picture className="work-cover" data-ratio={ratio}>
        <source type="image/avif" srcSet={workCoverSet(project.art, ratio, "avif")} sizes={sizes} />
        <img
          src={workCover(project.art, ratio)}
          srcSet={workCoverSet(project.art, ratio, "webp")}
          sizes={sizes}
          alt=""
          width={960}
          height={ratio === "16x9" ? 540 : 600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
        />
      </picture>
      <picture className="work-frost">
        <source type="image/avif" srcSet={workFrost(project.art, ratio, "avif")} />
        <img
          src={workFrost(project.art, ratio, "webp")}
          alt=""
          width={960}
          height={160}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
      <span className="work-copy">
        <span className="work-text">
          <Heading>
            {project.title}
            {project.kind === "ext" ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </Heading>
          {note ? <span className="work-note">{note}</span> : null}
        </span>
        <span className="work-button" aria-hidden="true">
          <Icon name={project.kind === "ext" ? "arrow-up-right" : "arrow-right"} />
        </span>
      </span>
      {project.impact ? (
        <span className="work-impact">
          <span>
            <b>{project.impact.figure}</b> {project.impact.text}
          </span>
        </span>
      ) : null}
    </>
  );

  if (project.kind === "case") {
    return (
      <Link className={className} href={href} {...data}>
        {body}
      </Link>
    );
  }
  // a live site or a store page, in a new tab
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener"
      {...data}
      {...outbound("work", href, project.title)}
    >
      {body}
    </a>
  );
}
