import { outbound } from "@/lib/analytics";
import {
  RECOMMENDATIONS_HREF,
  SHOW_RECOMMENDATIONS,
  WALL_DESCRIPTION,
  WALL_TITLE,
  sizeOf,
  voices,
} from "@/lib/testimonials";
import { Icon } from "./icon";
import { SectionHeader } from "./section-header";
import { TestimonialCarousel } from "./testimonial-carousel";

/** "Wall of testimonials": one row of cards, all the same kind, built like the Mentoring stories (a native scroller that
 *  snaps the current card to the center, neighbors smaller, glass dots). Each card is what was written, in full and as
 *  typed, who wrote it and where they work, and their logos in gray. Only the link to the recommendations on LinkedIn is
 *  a link. Styles `.voice*` and `.voices*` in globals.css. */
export function TestimonialWall() {
  const list = voices();
  return (
    <section id="testimonials">
      <SectionHeader title={WALL_TITLE} description={WALL_DESCRIPTION} />
      <TestimonialCarousel voices={list} sizes={list.map(sizeOf)} label={WALL_TITLE} />
      {SHOW_RECOMMENDATIONS ? (
        <p className="voices-more">
          <a
            href={RECOMMENDATIONS_HREF}
            target="_blank"
            rel="noopener"
            data-cursor-text="Open LinkedIn"
            {...outbound("testimonials", RECOMMENDATIONS_HREF, "recommendations")}
          >
            Read the recommendations on LinkedIn
            <Icon name="arrow-up-right" />
          </a>
        </p>
      ) : null}
    </section>
  );
}
