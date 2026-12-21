import { Atlas, Band, Chapter } from "@/components/project/atlas";
import { Col, Cols, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { Findings, Flow, Stages, Swatches } from "@/components/project/vidio-blocks";
import "@/components/project/vidio.css";
import { ImageViewer } from "@/components/work/image-viewer";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { VIDIO, VIDIO_DESCRIPTION, VIDIO_PATH, VIDIO_SLUG } from "@/lib/vidio-pages";
import { WORK_PATH } from "@/lib/work";

// The figures the viewer goes through, in reading order: the hero, the seven chapters, then Light and Night.
const list: Pic[] = [VIDIO.hero, ...VIDIO.experience.chapters.map((c) => c.pic), VIDIO.mood.pic];

export const metadata = projectMetadata({
  title: VIDIO.title,
  description: VIDIO_DESCRIPTION,
  path: VIDIO_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function VidioPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, VIDIO_SLUG);
  const f = VIDIO.system.foundations;
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={VIDIO.eyebrow}
        title={VIDIO.title}
        lede={VIDIO.lede}
        glance={VIDIO.glance}
      >
        <Wide>
          <Figure pic={VIDIO.hero} slug={VIDIO_SLUG} list={list} priority />
        </Wide>

        <Section
          id="outcome"
          title={VIDIO.outcome.title}
          lead={VIDIO.outcome.lead}
          text={VIDIO.outcome.text}
        >
          <Col>
            <Stats items={VIDIO.outcome.stats} tone="rows" />
          </Col>
        </Section>

        <Section id="chance" title={VIDIO.chance.title} text={VIDIO.chance.text} />
        <Section id="worth" title={VIDIO.worth.title} text={VIDIO.worth.text} />

        <Section id="research" title={VIDIO.research.title} text={VIDIO.research.text}>
          <Col>
            <Findings items={VIDIO.research.findings} />
          </Col>
        </Section>

        <Section id="designed" title={VIDIO.designed.title} text={VIDIO.designed.text}>
          <Col>
            <Cols items={VIDIO.designed.items} />
          </Col>
        </Section>

        <Section id="flow" title={VIDIO.flow.title} text={VIDIO.flow.text}>
          <Wide>
            <Flow steps={VIDIO.flow.steps} label={VIDIO.flow.title} />
          </Wide>
        </Section>

        <Section
          id="experience"
          title={VIDIO.experience.title}
          text={VIDIO.experience.text}
          gap="large"
        >
          {VIDIO.experience.chapters.map((chapter) => (
            <Chapter key={chapter.label} {...chapter} slug={VIDIO_SLUG} list={list} />
          ))}
        </Section>

        <Section id="mood" title={VIDIO.mood.title} text={VIDIO.mood.text} gap="large">
          <Wide>
            <Figure pic={VIDIO.mood.pic} slug={VIDIO_SLUG} list={list} />
          </Wide>
        </Section>

        <Section id="system" title={VIDIO.system.title} text={VIDIO.system.text} gap="large">
          <Wide>
            <Atlas>
              <Band title={f.title} text={f.text}>
                <Swatches colours={f.colours} />
              </Band>
              {VIDIO.system.bands.map((band) => (
                <Band key={band.title} title={band.title} text={band.text}>
                  <Stages label={band.title} items={band.items} />
                </Band>
              ))}
            </Atlas>
          </Wide>
        </Section>

        <Section id="behind" title={VIDIO.behind.title} text={VIDIO.behind.text} />

        <ReadNext slug="sipeta" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(VIDIO_SLUG, VIDIO.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={VIDIO_PATH}
        name={VIDIO.title}
        description={VIDIO_DESCRIPTION}
        image="/assets/work/vidio-live-events-and-podcasts-cover-16x9-1920.webp"
      />
    </>
  );
}
