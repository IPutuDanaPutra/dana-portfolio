import type { ReactNode } from "react";

/** The small picture inside a card of a Shift (240x96, flat inline SVG, a label for screen readers; the text
 *  inside only names the parts). Colors and strokes are classes in app/mentoring/art.css and case-study.css. */
export function CardArt({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="il il-card-art" viewBox="0 0 240 96" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
