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

const CURSOR = {
  case: "See the project",
  image: "See the images",
  ext: "Open on Behance",
} as const;

/** A project on the home page ("Selected work") and on /work, built like the deck cards and Mentoring stories:
 *  the whole cover on top (never cropped), a frosted, noisy band that carries its lower edge into the white,
 *  and under it the title, a round ink arrow (Apple blue on hover) and, on the home page, one sentence. The
 *  whole card is one link: the project page, the viewer (a link to /work that the viewer takes over), or Behance in
 *  a new tab. */
export function WorkCard({
  project,
  ratio,
  size,
  sentence,
  level = 3,
  sizes,
  priority,
}: {
  project: WorkProject;
  ratio: Ratio;
  size: "wide" | "half";
  /** Shown on the home page only. */
  sentence?: string;
  level?: 2 | 3;
  /** The `sizes` of the cover for the card's width. */
  sizes: string;
  /** The first picture of a page loads at once. */
  priority?: boolean;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const href = workHref(project);
  const className = "work-card";
  const data = {
    "data-size": size,
    "data-sentence": sentence ? "" : undefined,
    "data-cursor-text": CURSOR[project.kind],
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
          height={96}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
      <span className="work-copy">
        <Heading>
          {project.title}
          {project.kind === "ext" ? (
            <span className="sr-only"> (opens Behance in a new tab)</span>
          ) : null}
        </Heading>
        {sentence ? <p>{sentence}</p> : null}
        <span className="work-button" aria-hidden="true">
          <Icon name={project.kind === "ext" ? "arrow-up-right" : "arrow-right"} />
        </span>
      </span>
    </>
  );

  if (project.kind === "case") {
    return (
      <Link className={className} href={href} {...data}>
        {body}
      </Link>
    );
  }
  if (project.kind === "ext") {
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
  // A plain link to /work?project=<slug>&image=1: without script it reloads the page with the viewer open
  return (
    <a className={className} href={href} data-work-image={project.slug} {...data}>
      {body}
    </a>
  );
}
