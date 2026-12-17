import { Col, Numeral, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { ImageViewer } from "@/components/work/image-viewer";
import { OCR, OCR_PATH, SHARED } from "@/lib/farmacare-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "farmacare-ocr";
// The figures the viewer goes through, in reading order (the decisions' pictures are card-sized: no expand button).
const list = [
  OCR.hero,
  OCR.result.chart,
  OCR.approach.flow,
  OCR.approach.timeline,
  OCR.screens.pic,
];

export const metadata = projectMetadata({
  title: OCR.title,
  description: OCR.lede,
  path: OCR_PATH,
  image: {
    stem: "farmacare-ocr",
    alt: "The Farmacare OCR invoice draft on a desktop and a phone, with its two steps: choose the method, and match to the catalog.",
  },
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function FarmacareOcrPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: (typeof list)[number], priority?: boolean) => (
    <Wide>
      <Figure pic={pic} slug={SLUG} list={list} priority={priority} />
    </Wide>
  );
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={OCR.eyebrow}
        title={OCR.title}
        lede={OCR.lede}
        glance={OCR.glance}
      >
        {fig(OCR.hero, true)}

        <Section id="result" title={OCR.result.title} lead={OCR.result.lead}>
          <Col>
            <Stats items={OCR.result.stats} />
          </Col>
          {fig(OCR.result.chart)}
        </Section>
        <Section id="read" title={OCR.read.title} text={OCR.read.text} />
        <Section id="context" title={OCR.context.title} text={OCR.context.text} />
        <Section id="problem" title={OCR.problem.title} text={OCR.problem.text} />
        <Section id="approach" title={OCR.approach.title} text={OCR.approach.text}>
          {fig(OCR.approach.flow)}
          {fig(OCR.approach.timeline)}
        </Section>

        <Section id="decisions" title={OCR.decisionsTitle} gap="large" wideHead>
          <Wide>
            <ol className="pj-decisions">
              {OCR.decisions.map((d, i) => (
                <li className="pj-decision" key={d.title}>
                  <div className="pj-decision-text">
                    <Numeral n={i + 1} />
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                  <Figure pic={d.pic} slug={SLUG} list={list} size="wide" />
                </li>
              ))}
            </ol>
          </Wide>
        </Section>

        <Section id="screens" title={OCR.screens.title} text={OCR.screens.text} gap="large">
          {fig(OCR.screens.pic)}
        </Section>

        <ReadNext slug="farmacare-design-system" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, OCR.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={OCR_PATH}
        name={OCR.title}
        description={OCR.lede}
        image="/assets/work/farmacare-ocr-cover-16x9-1920.webp"
      />
    </>
  );
}
