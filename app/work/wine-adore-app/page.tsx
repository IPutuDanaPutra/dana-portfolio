import { Col, Cols, Numeral, Paragraphs, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { StoreLinks } from "@/components/project/store-links";
import { ImageViewer } from "@/components/work/image-viewer";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { WINE_ADORE, WINE_ADORE_PATH } from "@/lib/wine-adore-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "wine-adore-app";
// The figures the viewer goes through, in reading order (the decisions' pictures are card-sized, but open too).
const list: Pic[] = [
  WINE_ADORE.hero,
  WINE_ADORE.mvp.pic,
  ...WINE_ADORE.decisions.map((d) => d.pic),
  ...WINE_ADORE.system.pics,
  WINE_ADORE.web.pic,
];

export const metadata = projectMetadata({
  title: WINE_ADORE.title,
  description: WINE_ADORE.lede,
  path: WINE_ADORE_PATH,
  image: {
    stem: "wine-adore-app",
    alt: "Wine Adore App: five phones showing the shop, the label scan, the home screen, a wine and the corkage venues, on a rose background.",
  },
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function WineAdorePage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: Pic, priority?: boolean) => (
    <Wide>
      <Figure pic={pic} slug={SLUG} list={list} priority={priority} />
    </Wide>
  );
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={WINE_ADORE.eyebrow}
        title={WINE_ADORE.title}
        lede={WINE_ADORE.lede}
        glance={WINE_ADORE.glance}
      >
        {fig(WINE_ADORE.hero, true)}

        <Section id="result" title={WINE_ADORE.result.title} lead={WINE_ADORE.result.lead}>
          <Col>
            <Stats items={WINE_ADORE.result.stats} />
          </Col>
        </Section>
        <Section id="context" title={WINE_ADORE.context.title} text={WINE_ADORE.context.text} />
        <Section id="role" title={WINE_ADORE.role.title} text={WINE_ADORE.role.text} />

        <Section id="mvp" title={WINE_ADORE.mvp.title}>
          <Col>
            <Cols items={WINE_ADORE.mvp.jobs} />
          </Col>
          {fig(WINE_ADORE.mvp.pic)}
        </Section>

        <Section id="decisions" title={WINE_ADORE.decisionsTitle} gap="large" wideHead>
          <Wide>
            <ol className="pj-decisions">
              {WINE_ADORE.decisions.map((d, i) => (
                <li className="pj-decision" key={d.title}>
                  <div className="pj-decision-text">
                    <Numeral n={i + 1} />
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                  <Figure pic={d.pic} slug={SLUG} list={list} />
                </li>
              ))}
            </ol>
          </Wide>
        </Section>

        <Section
          id="system"
          title={WINE_ADORE.system.title}
          text={WINE_ADORE.system.text}
          gap="large"
        >
          {WINE_ADORE.system.pics.map((pic) => (
            <Wide key={pic.file}>
              <Figure pic={pic} slug={SLUG} list={list} />
            </Wide>
          ))}
        </Section>

        <Section id="web" title={WINE_ADORE.web.title} text={WINE_ADORE.web.text}>
          {fig(WINE_ADORE.web.pic)}
        </Section>

        <Section id="live" title={WINE_ADORE.live.title}>
          <Col>
            <StoreLinks {...WINE_ADORE.live} />
          </Col>
        </Section>

        <Col>
          <aside className="pj-note" aria-labelledby="note-title">
            <h2 id="note-title">{WINE_ADORE.note.title}</h2>
            <Paragraphs items={[WINE_ADORE.note.text]} />
          </aside>
        </Col>

        <ReadNext slug="farmacare-design-system" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, WINE_ADORE.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={WINE_ADORE_PATH}
        name={WINE_ADORE.title}
        description={WINE_ADORE.lede}
        image="/assets/work/wine-adore-app-cover-16x9-1920.webp"
      />
    </>
  );
}
