import { Atlas, Band, Chapter, Tiles } from "@/components/project/atlas";
import { Col, Cols, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { Journey, Palette } from "@/components/project/sipeta-blocks";
import "@/components/project/sipeta.css";
import { ImageViewer } from "@/components/work/image-viewer";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { SIPETA, SIPETA_DESCRIPTION, SIPETA_PATH } from "@/lib/sipeta-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "sipeta";
// The figures the viewer goes through, in reading order: the hero, then the five chapters of the app.
const list: Pic[] = [SIPETA.hero, ...SIPETA.app.chapters.map((c) => c.pic)];

export const metadata = projectMetadata({
  title: SIPETA.title,
  description: SIPETA_DESCRIPTION,
  path: SIPETA_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function SipetaPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const f = SIPETA.system.foundations;
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={SIPETA.eyebrow}
        title={SIPETA.title}
        lede={SIPETA.lede}
        glance={SIPETA.glance}
      >
        <Wide>
          <Figure pic={SIPETA.hero} slug={SLUG} list={list} priority />
        </Wide>

        <Section
          id="outcome"
          title={SIPETA.outcome.title}
          lead={SIPETA.outcome.lead}
          text={SIPETA.outcome.text}
        >
          <Col>
            <Stats items={SIPETA.outcome.stats} tone="rows" />
          </Col>
        </Section>

        <Section id="check" title={SIPETA.check.title} text={SIPETA.check.text} />

        <Section id="designed" title={SIPETA.designed.title} text={SIPETA.designed.text}>
          <Col>
            <Cols items={SIPETA.designed.items} />
          </Col>
        </Section>

        <Section id="journey" title={SIPETA.journey.title} text={SIPETA.journey.text}>
          <Wide>
            <Journey steps={SIPETA.journey.steps} label={SIPETA.journey.title} />
          </Wide>
        </Section>

        <Section id="app" title={SIPETA.app.title} text={SIPETA.app.text} gap="large">
          {SIPETA.app.chapters.map((chapter) => (
            <Chapter key={chapter.label} {...chapter} slug={SLUG} list={list} />
          ))}
        </Section>

        <Section id="system" title={SIPETA.system.title} text={SIPETA.system.text} gap="large">
          <Wide>
            <Atlas>
              <Band title={f.title} text={f.text}>
                <Palette colours={f.colours} />
              </Band>
              {SIPETA.system.bands.map((band) => (
                <Band key={band.title} title={band.title} text={band.text}>
                  <Tiles label={band.title} items={band.items} />
                </Band>
              ))}
            </Atlas>
          </Wide>
        </Section>

        <Section id="behind" title={SIPETA.behind.title} text={SIPETA.behind.text} />

        <ReadNext slug="finstar-mobile-app" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, SIPETA.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={SIPETA_PATH}
        name={SIPETA.title}
        description={SIPETA_DESCRIPTION}
        image="/assets/work/sipeta-cover-16x9-1920.webp"
      />
    </>
  );
}
