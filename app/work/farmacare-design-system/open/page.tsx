import { redirect } from "next/navigation";
import { Col, Cols, Rows, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { AccessLock } from "@/components/project/access-lock";
import { Testimonials } from "@/components/project/testimonials";
import { ImageViewer } from "@/components/work/image-viewer";
import { DS_OPEN, DS_OPEN_PATH, DS_PATH, SHARED, type Pic } from "@/lib/farmacare-pages";
import { hasAccess } from "@/lib/ds-access";

const SLUG = "farmacare-design-system";
// the cover is a public picture of the card; the page's own pictures are in private/work/
const cover: Pic = { file: "farmacare-design-system-cover-16x9", w: 2880, h: 1620 };
// The figures the viewer goes through, in reading order.
const list: Pic[] = [
  DS_OPEN.built.timeline,
  DS_OPEN.foundations.pic,
  DS_OPEN.tokens.pic,
  DS_OPEN.components.pic,
  DS_OPEN.docs.pic,
  DS_OPEN.skill.arch,
  DS_OPEN.skill.modes,
  DS_OPEN.who.flow,
  DS_OPEN.who.beforeAfter,
  DS_OPEN.proof.pic,
  DS_OPEN.audit.pic,
  DS_OPEN.impact.pic,
];

// Never in search results and never cached by a shared cache: next.config.ts adds the headers, and the page
// itself is rendered per request, only for a visitor with the access cookie.
export const metadata = projectMetadata({
  title: DS_OPEN.title,
  description: DS_OPEN.lede,
  path: DS_OPEN_PATH,
  index: false,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function DesignSystemOpenPage({ searchParams }: Props) {
  // Without the cookie nothing of this page is rendered: back to the brief, with the access card in view.
  if (!(await hasAccess())) redirect(`${DS_PATH}#access`);
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: Pic, extra: { priority?: boolean; expand?: boolean } = {}) => (
    <Wide>
      <Figure pic={pic} slug={SLUG} list={list} {...extra} />
    </Wide>
  );
  return (
    <>
      <ProjectPage
        back={{ href: DS_PATH, label: "the project", history: true }}
        eyebrow={DS_OPEN.eyebrow}
        title={DS_OPEN.title}
        lede={DS_OPEN.lede}
        glance={DS_OPEN.glance}
      >
        {fig(cover, { priority: true, expand: false })}

        <Section id="result" title={DS_OPEN.result.title} lead={DS_OPEN.result.lead}>
          <Col>
            <Stats items={DS_OPEN.result.stats} />
          </Col>
        </Section>

        <Section id="built" title={DS_OPEN.built.title}>
          <Col>
            <Rows items={DS_OPEN.built.rows} />
          </Col>
          {fig(DS_OPEN.built.timeline)}
        </Section>

        <Section id="context" title={DS_OPEN.context.title} text={DS_OPEN.context.text}>
          <Col>
            <Cols items={SHARED.problems} />
          </Col>
        </Section>

        <Section id="foundations" title={DS_OPEN.foundations.title} text={DS_OPEN.foundations.text}>
          {fig(DS_OPEN.foundations.pic)}
        </Section>
        <Section id="tokens" title={DS_OPEN.tokens.title} text={DS_OPEN.tokens.text}>
          {fig(DS_OPEN.tokens.pic)}
        </Section>
        <Section id="components" title={DS_OPEN.components.title} text={DS_OPEN.components.text}>
          {fig(DS_OPEN.components.pic)}
        </Section>
        <Section id="access" title={DS_OPEN.access.title} text={DS_OPEN.access.text} />
        <Section id="docs" title={DS_OPEN.docs.title} text={DS_OPEN.docs.text}>
          {fig(DS_OPEN.docs.pic)}
        </Section>
        <Section id="skill" title={DS_OPEN.skill.title} text={DS_OPEN.skill.text}>
          {fig(DS_OPEN.skill.arch)}
          {fig(DS_OPEN.skill.modes)}
        </Section>
        <Section id="who" title={DS_OPEN.who.title} text={DS_OPEN.who.text}>
          {fig(DS_OPEN.who.flow)}
          {fig(DS_OPEN.who.beforeAfter)}
        </Section>
        <Section id="proof" title={DS_OPEN.proof.title} text={DS_OPEN.proof.text}>
          {fig(DS_OPEN.proof.pic)}
        </Section>
        <Section id="audit" title={DS_OPEN.audit.title} text={DS_OPEN.audit.text}>
          <Col>
            <Figure pic={DS_OPEN.audit.pic} slug={SLUG} list={list} size="column" />
          </Col>
        </Section>
        <Section id="impact" title={DS_OPEN.impact.title} lead={DS_OPEN.impact.lead}>
          {fig(DS_OPEN.impact.pic)}
          <Col>
            <Cols items={DS_OPEN.impact.cols} />
          </Col>
        </Section>
        <Section id="shared" title={DS_OPEN.shared.title}>
          <Col>
            <Rows items={DS_OPEN.shared.rows} />
          </Col>
        </Section>

        <Testimonials />

        <ReadNext slug="farmacare-ocr" {...SHARED.readNext} />
        <AccessLock />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, DS_OPEN.title, list)]} initial={initial} />
    </>
  );
}
