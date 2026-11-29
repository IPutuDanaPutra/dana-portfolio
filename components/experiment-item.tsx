import type { Experiment } from "@/lib/content";
import { Icon } from "./icon";

export function ExperimentItem({ experiment }: { experiment: Experiment }) {
  return (
    <div className="item">
      <div className="item-icon">
        <div className="item-icon-front">
          <Icon name={experiment.icon} />
        </div>
      </div>
      <div className="item-body">
        <a
          className="exp-title"
          href={experiment.href}
          target="_blank"
          rel="noopener"
          data-cursor-text={experiment.cursor}
        >
          {experiment.title}
        </a>
        <p className="exp-desc">{experiment.description}</p>
      </div>
    </div>
  );
}
