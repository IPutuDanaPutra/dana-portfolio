import { outbound } from "@/lib/analytics";
import { workCover, workCoverSet, workFrost, WORK_SIZES } from "@/lib/work";
import { Icon } from "../icon";

/** The page's closing card for a project that lives on a website: the project's cover on top melts into the white
 *  through the work cards' fluid frost, and under it one light pill, "Visit <site>", with the round ink arrow. It is the
 *  recipe of `StoreLinks` (`.pj-live`) without a title and badges, so the link is the only thing on it. The link
 *  opens in a new tab. */
export function SiteVisit({
  art,
  slug,
  href,
  label,
  cursorText = "Visit website",
}: {
  /** File stem of the cover's baked pictures (see `workCover`). */
  art: string;
  /** The project's slug, for the outbound event. */
  slug: string;
  href: string;
  label: string;
  /** The cursor's label over the pill. */
  cursorText?: string;
}) {
  return (
    <section className="pj-col pj-section" aria-label={label}>
      <div className="pj-live">
        <picture className="work-cover" data-ratio="16x9">
          <source
            type="image/avif"
            srcSet={workCoverSet(art, "16x9", "avif")}
            sizes={WORK_SIZES.wide}
          />
          <img
            src={workCover(art, "16x9")}
            srcSet={workCoverSet(art, "16x9", "webp")}
            sizes={WORK_SIZES.wide}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <picture className="work-frost">
          <source type="image/avif" srcSet={workFrost(art, "16x9", "avif")} />
          <img
            src={workFrost(art, "16x9", "webp")}
            alt=""
            width={960}
            height={160}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="pj-live-body" data-solo="">
          <a
            className="pj-site"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text={cursorText}
            {...outbound(slug, href, "website")}
          >
            <span className="pj-site-label">{label}</span>
            <span className="pj-store-go" aria-hidden="true">
              <Icon name="arrow-up-right" />
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
