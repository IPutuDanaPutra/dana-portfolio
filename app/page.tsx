import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { OrgLogos } from "@/components/org-logos";
import { PosterCaption } from "@/components/poster-caption";
import { Reveal } from "@/components/reveal";
import { RolesTooltip } from "@/components/roles-tooltip";
import { SectionHeader } from "@/components/section-header";
import { DeckCard } from "@/components/slide-decks/deck-card";
import { TestimonialWall } from "@/components/testimonial-wall";
import { SiteFooter } from "@/components/site-footer";
import { SpeakingStrip } from "@/components/speaking-strip";
import { StoryCarousel } from "@/components/story-carousel";
import { WarmImages } from "@/components/warm-images";
import { WorkCard } from "@/components/work/work-card";
import { WorkItem } from "@/components/work-item";
import {
  collaborators,
  communities,
  COLLABORATION,
  experiments,
  SPEAKING_DESCRIPTION,
  SPEAKING_TITLE,
  STORIES_DESCRIPTION,
  STORIES_TITLE,
  stories,
  trusted,
  writings,
} from "@/lib/content";
import { ABOUT, PERSON_NAME, ROLES } from "@/lib/site";
import { SLIDES_DESCRIPTION, SLIDES_TITLE, slideDecks } from "@/lib/slide-decks";
import { featuredWork, WORK_DESCRIPTION, WORK_PATH, WORK_SIZES, WORK_TITLE } from "@/lib/work";

/** What rises into place on the first scroll to it, in page order (components/reveal.tsx). */
const REVEAL =
  ".section-head, .trusted-logos, .marquee, .stories, .item, .section-note, .work-grid > li, .work-all";

export default function Home() {
  const selectedWork = featuredWork(); // empty (no section) until three projects are published
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main>
        <header className="intro">
          <Avatar />
          <div>
            <h1>
              {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size signature mark */}
              <img
                className="signature"
                src="/assets/signature.png"
                alt={PERSON_NAME}
                width={88}
                height={32}
              />
            </h1>
            <RolesTooltip
              roles={ROLES.join(", ")}
              title="Designer across the product lifecycle"
              text="Fluent in product design, design systems, and design operations. Design engineering is the next step, currently AI-powered: prototypes that carry ideas toward engineering handoff."
            />
          </div>
        </header>

        <p className="lede">{ABOUT}</p>

        <section>
          <SectionHeader
            title="Organizations that have trusted the work"
            description="From government institutions and banks to technology companies, academies, and universities."
          />
          <OrgLogos logos={trusted} />
        </section>

        <section>
          <SectionHeader title={SPEAKING_TITLE} description={SPEAKING_DESCRIPTION} />
          <SpeakingStrip />
        </section>

        <section id="stories">
          <SectionHeader title={STORIES_TITLE} description={STORIES_DESCRIPTION} />
          <StoryCarousel stories={stories} label={STORIES_TITLE} />
        </section>

        <section>
          <SectionHeader
            title="Communities I built and co-initiated"
            description="Three communities in Bali. 15+ events, online and offline. 1,000+ registrations in total."
          />
          {communities.map((c) => (
            <WorkItem key={c.href} work={c} />
          ))}
          <p className="section-note">{COLLABORATION}</p>
          <OrgLogos logos={collaborators} className="centered" />
        </section>

        {selectedWork.length ? (
          <section id="selected-work">
            <SectionHeader title={WORK_TITLE} description={WORK_DESCRIPTION} />
            <ul className="work-grid">
              {selectedWork.map((project) => (
                <li key={project.slug} data-size={project.layout}>
                  <WorkCard
                    project={project}
                    ratio="16x9"
                    size={project.layout}
                    sizes={WORK_SIZES[project.layout]}
                  />
                </li>
              ))}
            </ul>
            <p className="work-all">
              <Link href={WORK_PATH} data-cursor-text="See all work">
                See all work
                <Icon name="arrow-right" />
              </Link>
            </p>
          </section>
        ) : null}

        <section>
          <SectionHeader title="Experiments" description="Where ideas become working things." />
          {experiments.map((e) => (
            <WorkItem key={e.href} work={e} />
          ))}
        </section>

        <section>
          <SectionHeader
            title="Writings"
            description="Notes on how design works in practice, and how it can work better."
          />
          {writings.map((w) => (
            <WorkItem key={w.href} work={w} />
          ))}
        </section>

        <section id="slide-decks">
          <SectionHeader title={SLIDES_TITLE} description={SLIDES_DESCRIPTION} />
          <ul className="work-grid">
            {slideDecks.map((deck) => (
              <li key={deck.slug} data-size="half">
                <DeckCard deck={deck} />
              </li>
            ))}
          </ul>
        </section>

        <TestimonialWall />

        <SiteFooter />

        <CursorLabel />
        <PosterCaption />
        <Reveal targets={REVEAL} />
        <WarmImages />
      </main>
      <JsonLd />
    </>
  );
}
