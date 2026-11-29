import type { Experiment } from "@/lib/content";
import { Icon } from "./icon";

export function ExperimentItem({ experiment }: { experiment: Experiment }) {
  return (
    <div className="item">
      <div className="item-icon exp-icon">
        <div className="item-icon-front">
          <Icon name={experiment.icon} />
        </div>
      </div>
      <a
        className="exp-title"
        href={experiment.href}
        target="_blank"
        rel="noopener"
        data-cursor-icon={experiment.cursor.icon}
        data-cursor-text={experiment.cursor.text}
      >
        {experiment.title}
      </a>
    </div>
  );
}
