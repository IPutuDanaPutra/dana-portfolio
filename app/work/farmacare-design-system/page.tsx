import { AccessGate } from "@/components/project/access-gate";
import { Col, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { WorkCard } from "@/components/work/work-card";
import { DS_FRAMEWORK_PATH, DS_LOCKED, DS_PATH } from "@/lib/farmacare-pages";
import { WORK_PATH, type WorkProject } from "@/lib/work";

export const metadata = projectMetadata({
  title: DS_LOCKED.title,
  description: DS_LOCKED.lede,
  path: DS_PATH,
  image: {
    stem: "farmacare-design-system",
    alt: "A grid of Farmacare design system components: buttons, chips, badges, colour, input, typography, price and table row.",
  },
});

// The framework page is not a project (no card on Home or /work, not in the sitemap): its card is made here.
const framework: WorkProject = {
  slug: "design-system-framework",
  title: DS_LOCKED.framework.title,
  kind: "case",
  layout: "wide",
  published: true,
  art: "design-system-framework",
  href: DS_FRAMEWORK_PATH,
};

export default function DesignSystemPage() {
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={DS_LOCKED.eyebrow}
        title={DS_LOCKED.title}
        lede={DS_LOCKED.lede}
        glance={DS_LOCKED.glance}
      >
        <Wide>
          <Figure pic={DS_LOCKED.hero} slug="" list={[]} size="wide" expand={false} priority />
        </Wide>

        <Section id="result" title={DS_LOCKED.result.title} lead={DS_LOCKED.result.lead}>
          <Col>
            <Stats items={DS_LOCKED.result.stats} />
          </Col>
        </Section>
        <Section id="why" title={DS_LOCKED.why.title} text={DS_LOCKED.why.text}>
          <Wide>
            <Figure pic={DS_LOCKED.why.pic} slug="" list={[]} expand={false} />
          </Wide>
        </Section>

        <section className="pj-col pj-next" aria-labelledby="deeper-title">
          <h2 id="deeper-title">{DS_LOCKED.deeper.title}</h2>
          <p className="pj-next-sub">{DS_LOCKED.deeper.sub}</p>
          <AccessGate />
          <p className="pj-bridge">
            {DS_LOCKED.deeper.bridge}
            <svg
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 3.5v11M4.5 10 9 14.5 13.5 10" />
            </svg>
          </p>
          <WorkCard
            project={framework}
            ratio="16x9"
            size="wide"
            level={3}
            sizes="(min-width: 692px) 644px, calc(100vw - 40px)"
            note={DS_LOCKED.framework.text}
          />
        </section>
      </ProjectPage>
      <ProjectJsonLd
        path={DS_PATH}
        name={DS_LOCKED.title}
        description={DS_LOCKED.lede}
        image="/assets/work/farmacare-design-system-cover-16x9-1920.webp"
      />
    </>
  );
}
