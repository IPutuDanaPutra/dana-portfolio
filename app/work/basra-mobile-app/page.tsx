import {
  Barriers,
  Chapter,
  Flow,
  Groups,
  Indicators,
  System,
} from "@/components/project/basra-blocks";
import "@/components/project/basra.css";
import { Col, Cols, Paragraphs, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { ProjectVideo } from "@/components/project/video";
import { ImageViewer } from "@/components/work/image-viewer";
import { BASRA, BASRA_DESCRIPTION, BASRA_PATH } from "@/lib/basra-pages";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "basra-mobile-app";
// The figures the viewer goes through, in reading order: the hero, then the five chapters of the app.
const list: Pic[] = [BASRA.hero, ...BASRA.app.chapters.map((c) => c.pic)];

export const metadata = projectMetadata({
  title: BASRA.title,
  description: BASRA_DESCRIPTION,
  path: BASRA_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function BasraPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const v = BASRA.video;
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={BASRA.eyebrow}
        title={BASRA.title}
        lede={BASRA.lede}
        glance={BASRA.glance}
      >
        <Wide>
          <Figure pic={BASRA.hero} slug={SLUG} list={list} priority />
        </Wide>

        <Col>
          <aside className="pj-note" aria-labelledby="note-title">
            <p className="bs-label">{BASRA.note.label}</p>
            <h2 id="note-title">{BASRA.note.title}</h2>
            <Paragraphs items={[BASRA.note.text]} />
          </aside>
        </Col>

        <Section id="video" title={v.title}>
          <Wide>
            <ProjectVideo
              src={v.video}
              poster={v.poster}
              w={v.w}
              h={v.h}
              label={v.label}
              caption={v.caption}
            />
          </Wide>
        </Section>

        <Section
          id="outcome"
          title={BASRA.outcome.title}
          lead={BASRA.outcome.lead}
          text={BASRA.outcome.text}
        />

        <Section id="problem" title={BASRA.problem.title}>
          <Col>
            <Stats items={BASRA.problem.stats} tone="rows" />
            <Paragraphs items={BASRA.problem.text} />
          </Col>
        </Section>

        <Section id="role" title={BASRA.role.title} text={BASRA.role.text}>
          <Col>
            <Cols items={BASRA.role.items} />
          </Col>
        </Section>

        <Section id="barriers" title={BASRA.barriers.title} text={BASRA.barriers.text}>
          <Col>
            <Barriers items={BASRA.barriers.items} appLabel="In the app" />
          </Col>
        </Section>

        <Section id="flow" title={BASRA.flow.title} text={BASRA.flow.text}>
          <Wide>
            <Flow
              steps={BASRA.flow.steps}
              stepLabel={BASRA.flow.stepLabel}
              label={BASRA.flow.title}
            />
          </Wide>
          <Col>
            <Indicators {...BASRA.indicators} />
          </Col>
        </Section>

        <Section id="chapters" title={BASRA.chapters.title} text={BASRA.chapters.text}>
          <Col>
            <Groups groups={BASRA.chapters.groups} />
          </Col>
        </Section>

        <Section id="app" title={BASRA.app.title} text={BASRA.app.text} gap="large">
          {BASRA.app.chapters.map((chapter) => (
            <Chapter key={chapter.label} {...chapter} slug={SLUG} list={list} />
          ))}
        </Section>

        <Section id="system" title={BASRA.system.title} text={BASRA.system.text} gap="large">
          <Wide>
            <System data={BASRA.system} />
          </Wide>
        </Section>

        <ReadNext slug="inspix-technologies-web-app" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, BASRA.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={BASRA_PATH}
        name={BASRA.title}
        description={BASRA_DESCRIPTION}
        image="/assets/work/basra-mobile-app-cover-16x9-1920.webp"
      />
    </>
  );
}
