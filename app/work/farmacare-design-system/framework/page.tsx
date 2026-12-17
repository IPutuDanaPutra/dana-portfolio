import Link from "next/link";
import { Col, Cols, Numeral, Rows, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { Testimonials } from "@/components/project/testimonials";
import { ImageViewer } from "@/components/work/image-viewer";
import {
  DS_FRAMEWORK_PATH,
  DS_OPEN,
  DS_PATH,
  FRAMEWORK,
  SHARED,
  type Pic,
} from "@/lib/farmacare-pages";

const SLUG = "design-system-framework";
const list: Pic[] = [
  FRAMEWORK.hero,
  FRAMEWORK.approach.arch,
  FRAMEWORK.conversation.pic,
  FRAMEWORK.proof.pic,
  FRAMEWORK.impact.pic,
];

// Public and linked only from the locked Design System page and the "request sent" screen; it is not in the sitemap.
// It has no `noindex` (the owner decides that), so a search engine that finds the link may still list it.
export const metadata = projectMetadata({
  title: FRAMEWORK.title,
  description: FRAMEWORK.lede,
  path: DS_FRAMEWORK_PATH,
  image: {
    stem: "design-system-framework",
    alt: "Before and after: every idea waits for one designer, then every idea runs through the design system.",
  },
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function FrameworkPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: Pic, priority?: boolean) => (
    <Wide>
      <Figure pic={pic} slug={SLUG} list={list} priority={priority} />
    </Wide>
  );
  return (
    <>
      <ProjectPage
        back={{ href: DS_PATH, label: "the project", history: true }}
        eyebrow={FRAMEWORK.eyebrow}
        title={FRAMEWORK.title}
        lede={FRAMEWORK.lede}
        glance={FRAMEWORK.glance}
      >
        {fig(FRAMEWORK.hero, true)}

        <Section id="result" title={FRAMEWORK.result.title} lead={FRAMEWORK.result.lead}>
          <Col>
            <Stats items={FRAMEWORK.result.stats} />
          </Col>
        </Section>

        <Section id="problem" title={FRAMEWORK.problem.title} text={FRAMEWORK.problem.text}>
          <Col>
            <Cols items={SHARED.problems} />
            <p className="pj-p">{FRAMEWORK.problem.after}</p>
          </Col>
        </Section>

        <Section id="approach" title={FRAMEWORK.approach.title} text={FRAMEWORK.approach.text}>
          {fig(FRAMEWORK.approach.arch)}
        </Section>
        <Section
          id="conversation"
          title={FRAMEWORK.conversation.title}
          text={FRAMEWORK.conversation.text}
        >
          {fig(FRAMEWORK.conversation.pic)}
        </Section>
        <Section id="proof" title={FRAMEWORK.proof.title} text={FRAMEWORK.proof.text}>
          {fig(FRAMEWORK.proof.pic)}
        </Section>
        <Section id="impact" title={FRAMEWORK.impact.title} lead={FRAMEWORK.impact.lead}>
          {fig(FRAMEWORK.impact.pic)}
          <Col>
            <Cols items={FRAMEWORK.impact.cols} />
          </Col>
        </Section>

        <Section id="decisions" title={FRAMEWORK.decisionsTitle}>
          <Col>
            <ol className="pj-trade">
              {FRAMEWORK.decisions.map((d, i) => (
                <li key={d.title}>
                  <Numeral n={i + 1} />
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <p className="pj-tradeoff">
                    <strong>Trade-off.</strong> {d.tradeoff}
                  </p>
                </li>
              ))}
            </ol>
          </Col>
        </Section>
        <Section id="learned" title={FRAMEWORK.learned.title}>
          <Col>
            <Rows items={FRAMEWORK.learned.rows} />
          </Col>
        </Section>
        <Section id="shared" title={FRAMEWORK.shared.title}>
          <Col>
            <Rows items={DS_OPEN.shared.rows.slice(0, 5)} />
          </Col>
        </Section>

        <Testimonials />

        <Col>
          <p className="pj-quote">{FRAMEWORK.quote}</p>
        </Col>

        <section className="pj-col pj-next" aria-labelledby="applied-title">
          <h2 id="applied-title">{FRAMEWORK.applied.title}</h2>
          <p className="pj-next-sub">{FRAMEWORK.applied.text}</p>
          <Link className="pj-pill" href={DS_PATH} data-cursor-text="See it applied">
            {FRAMEWORK.applied.button}
          </Link>
        </section>
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, FRAMEWORK.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={DS_FRAMEWORK_PATH}
        name={FRAMEWORK.title}
        description={FRAMEWORK.lede}
        image="/assets/work/design-system-framework-cover-16x9-1920.webp"
        listed={false}
      />
    </>
  );
}
