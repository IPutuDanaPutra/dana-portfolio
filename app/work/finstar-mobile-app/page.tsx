import { Col, Cols, Paragraphs, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { Chapter } from "@/components/project/atlas";
import {
  Board,
  Compare,
  Panels,
  Persona,
  Questions,
  System,
  Thread,
} from "@/components/project/finstar-blocks";
import "@/components/project/finstar.css";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ProjectVideo } from "@/components/project/video";
import { ReadNext } from "@/components/project/read-next";
import { ImageViewer } from "@/components/work/image-viewer";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { FINSTAR, FINSTAR_DESCRIPTION, FINSTAR_PATH } from "@/lib/finstar-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "finstar-mobile-app";
// The figures the viewer goes through, in reading order: the hero, then the five chapters of the app.
const list: Pic[] = [FINSTAR.hero, ...FINSTAR.app.chapters.map((c) => c.pic)];

export const metadata = projectMetadata({
  title: FINSTAR.title,
  description: FINSTAR_DESCRIPTION,
  path: FINSTAR_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function FinstarPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const r = FINSTAR.research;
  const v = FINSTAR.video;
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={FINSTAR.eyebrow}
        title={FINSTAR.title}
        lede={FINSTAR.lede}
        glance={FINSTAR.glance}
      >
        <Wide>
          <Figure pic={FINSTAR.hero} slug={SLUG} list={list} priority />
        </Wide>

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
          title={FINSTAR.outcome.title}
          lead={FINSTAR.outcome.lead}
          text={FINSTAR.outcome.text}
        >
          <Col>
            <Stats items={FINSTAR.outcome.stats} tone="rows" />
          </Col>
        </Section>

        <Section id="hats" title={FINSTAR.hats.title} text={FINSTAR.hats.text}>
          <Col>
            <Cols items={FINSTAR.hats.items} />
          </Col>
        </Section>

        <Section id="research" title={r.title} text={r.text}>
          <Wide>
            <Thread {...r.thread} />
          </Wide>
          <Col>
            <Paragraphs items={r.walk} />
          </Col>
          <Wide>
            <Board
              id="empathy"
              label={r.empathy.label}
              title={r.empathy.title}
              text={r.empathy.text}
            >
              <Panels panels={r.empathy.panels} label={r.empathy.title} scroll />
            </Board>
            <Persona {...r.persona} />
            <Board
              id="compare"
              label={r.compare.label}
              title={r.compare.title}
              text={r.compare.text}
            >
              <Compare
                a={r.compare.a}
                b={r.compare.b}
                groups={r.compare.groups}
                label={r.compare.title}
              />
            </Board>
            <Board id="swot" label={r.swot.label} title={r.swot.title} text={r.swot.text}>
              <Panels panels={r.swot.panels} label={r.swot.title} />
            </Board>
            <p className="fs-note fs-wide-note">{r.stickiesNote}</p>
          </Wide>
          <Col>
            <Stats items={r.stats} />
            <p className="fs-note">{r.statsNote}</p>
          </Col>
        </Section>

        <Section id="features" title={FINSTAR.features.title} text={FINSTAR.features.text}>
          <Wide>
            <Questions
              items={FINSTAR.features.items}
              label={FINSTAR.features.label}
              region={FINSTAR.features.title}
            />
          </Wide>
        </Section>

        <Section id="app" title={FINSTAR.app.title} text={FINSTAR.app.text} gap="large">
          {FINSTAR.app.chapters.map((chapter) => (
            <Chapter key={chapter.label} {...chapter} slug={SLUG} list={list} />
          ))}
        </Section>

        <Section id="system" title={FINSTAR.system.title} text={FINSTAR.system.text} gap="large">
          <Wide>
            <System foundations={FINSTAR.system.foundations} bands={FINSTAR.system.bands} />
          </Wide>
        </Section>

        <Section id="behind" title={FINSTAR.behind.title} text={FINSTAR.behind.text} />

        <ReadNext slug="basra-mobile-app" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, FINSTAR.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={FINSTAR_PATH}
        name={FINSTAR.title}
        description={FINSTAR_DESCRIPTION}
        image="/assets/work/finstar-mobile-app-cover-16x9-1920.webp"
      />
    </>
  );
}
