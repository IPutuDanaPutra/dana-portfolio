import type { Work } from "@/lib/content";
import { Icon } from "./icon";

/** One row of Experiments or Writings: glyph tile, title, one-line description; the link covers the row. */
export function WorkItem({ work }: { work: Work }) {
  return (
    <div className="item">
      <div className="item-icon">
        <div className="item-icon-front">
          <Icon name={work.icon} />
        </div>
      </div>
      <div className="item-body">
        <a
          className="item-title"
          href={work.href}
          target="_blank"
          rel="noopener"
          data-cursor-text={work.cursor}
        >
          {work.title}
        </a>
        <p className="item-desc">{work.description}</p>
      </div>
    </div>
  );
}
