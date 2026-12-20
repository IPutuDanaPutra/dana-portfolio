import { Col, Cols, Paragraphs, Section, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { Recognition } from "@/components/project/recognition";
import { SiteVisit } from "@/components/project/site-visit";
import { ImageViewer } from "@/components/work/image-viewer";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { INSPIX, INSPIX_BEHANCE_URL, INSPIX_DESCRIPTION, INSPIX_PATH } from "@/lib/inspix-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "inspix-technologies-web-app";
// The figures the viewer goes through, in reading order.
const list: Pic[] = [
  INSPIX.hero,
  ...INSPIX.inspaire.pics,
  ...INSPIX.landing.pics,
  INSPIX.brand.pic,
  ...INSPIX.social.pics,
];

export const metadata = projectMetadata({
  title: INSPIX.title,
  description: INSPIX_DESCRIPTION,
  path: INSPIX_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function InspixPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: Pic, priority?: boolean) => (
    <Wide key={pic.file}>
      <Figure pic={pic} slug={SLUG} list={list} priority={priority} />
    </Wide>
  );
  const rec = INSPIX.recognition;
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={INSPIX.eyebrow}
        title={INSPIX.title}
        lede={INSPIX.lede}
        glance={INSPIX.glance}
      >
        {fig(INSPIX.hero, true)}

        <Section id="recognition" title={rec.title} lead={rec.lead}>
          <Col>
            <Recognition
              winner={rec.winner}
              award={rec.award}
              organisers={rec.organisers}
              logos={rec.logos}
              supportTitle={rec.supportTitle}
              support={rec.support}
            />
          </Col>
        </Section>
        <Section id="context" title={INSPIX.context.title} text={INSPIX.context.text} />

        <Section id="role" title={INSPIX.role.title} text={INSPIX.role.text}>
          <Col>
            <Cols items={INSPIX.role.items} />
          </Col>
        </Section>

        <Section
          id="inspaire"
          title={INSPIX.inspaire.title}
          text={INSPIX.inspaire.text}
          gap="large"
        >
          <Col>
            <Cols items={INSPIX.inspaire.steps} />
          </Col>
          {INSPIX.inspaire.pics.map((pic) => fig(pic))}
        </Section>

        <Section id="landing" title={INSPIX.landing.title} text={INSPIX.landing.text}>
          {INSPIX.landing.pics.map((pic) => fig(pic))}
        </Section>

        <Section id="brand" title={INSPIX.brand.title} text={INSPIX.brand.text}>
          {fig(INSPIX.brand.pic)}
        </Section>

        <Section id="social" title={INSPIX.social.title} text={INSPIX.social.text}>
          {INSPIX.social.pics.map((pic) => fig(pic))}
        </Section>

        <Section id="behance" title={INSPIX.behance.title} text={INSPIX.behance.text} />
        <SiteVisit
          art={SLUG}
          slug={SLUG}
          href={INSPIX_BEHANCE_URL}
          label={INSPIX.behance.button}
          cursorText="View on Behance"
        />

        <Col>
          <aside className="pj-note" aria-labelledby="note-title">
            <h2 id="note-title">{INSPIX.note.title}</h2>
            <Paragraphs items={[INSPIX.note.text]} />
          </aside>
        </Col>

        <ReadNext slug="alterstay-web-app" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, INSPIX.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={INSPIX_PATH}
        name={INSPIX.title}
        description={INSPIX_DESCRIPTION}
        image="/assets/work/inspix-technologies-web-app-cover-16x9-1920.webp"
      />
    </>
  );
}
