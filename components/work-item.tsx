import { outbound } from "@/lib/analytics";
import type { Work } from "@/lib/content";
import { Icon } from "./icon";

/** One row of Experiments, Writings or Communities: glyph or photo tile, title, one-line description;
 *  the link covers the row. */
export function WorkItem({ work }: { work: Work }) {
  return (
    <div className="item">
      <div className="item-icon">
        <div className={work.photo ? "item-icon-front has-photo" : "item-icon-front"}>
          {work.photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- 150px WebP, already the smallest sensible size
            <img
              className="item-photo"
              src={work.photo.src}
              alt=""
              width={work.photo.width}
              height={work.photo.height}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <Icon name={work.icon} />
          )}
        </div>
      </div>
      <div className="item-body">
        <a
          className="item-title"
          href={work.href}
          target="_blank"
          rel="noopener"
          data-cursor-text={work.cursor}
          {...outbound("work", work.href, work.title)}
        >
          {work.title}
        </a>
        <p className="item-desc">{work.description}</p>
      </div>
    </div>
  );
}
