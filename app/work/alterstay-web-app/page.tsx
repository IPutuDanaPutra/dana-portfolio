import { Col, Cols, Paragraphs, Section, Stats, Wide } from "@/components/project/blocks";
import { Figure, viewable, viewerStart } from "@/components/project/figure";
import { projectMetadata } from "@/components/project/metadata";
import { ProjectJsonLd } from "@/components/project/project-json-ld";
import { ProjectPage } from "@/components/project/project-page";
import { ReadNext } from "@/components/project/read-next";
import { SiteVisit } from "@/components/project/site-visit";
import { ImageViewer } from "@/components/work/image-viewer";
import {
  ALTERSTAY,
  ALTERSTAY_DESCRIPTION,
  ALTERSTAY_PATH,
  ALTERSTAY_URL,
} from "@/lib/alterstay-pages";
import { SHARED, type Pic } from "@/lib/farmacare-pages";
import { WORK_PATH } from "@/lib/work";

const SLUG = "alterstay-web-app";
// The figures the viewer goes through, in reading order.
const list: Pic[] = [
  ALTERSTAY.hero,
  ...ALTERSTAY.interface.pics,
  ALTERSTAY.phone.pic,
  ALTERSTAY.owners.pic,
  ...ALTERSTAY.system.pics,
  ALTERSTAY.illustrations.pic,
  ALTERSTAY.live.pic,
];

export const metadata = projectMetadata({
  title: ALTERSTAY.title,
  description: ALTERSTAY_DESCRIPTION,
  path: ALTERSTAY_PATH,
});

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export default async function AlterstayPage({ searchParams }: Props) {
  const initial = viewerStart(await searchParams, SLUG);
  const fig = (pic: Pic, priority?: boolean) => (
    <Wide key={pic.file}>
      <Figure pic={pic} slug={SLUG} list={list} priority={priority} />
    </Wide>
  );
  return (
    <>
      <ProjectPage
        back={{ href: WORK_PATH, label: "work" }}
        eyebrow={ALTERSTAY.eyebrow}
        title={ALTERSTAY.title}
        lede={ALTERSTAY.lede}
        glance={ALTERSTAY.glance}
      >
        {fig(ALTERSTAY.hero, true)}

        <Section id="result" title={ALTERSTAY.result.title} lead={ALTERSTAY.result.lead}>
          <Col>
            <Stats items={ALTERSTAY.result.stats} tone="tiles" />
          </Col>
        </Section>
        <Section id="context" title={ALTERSTAY.context.title} text={ALTERSTAY.context.text} />
        <Section id="role" title={ALTERSTAY.role.title} text={ALTERSTAY.role.text} />

        <Section id="setup" title={ALTERSTAY.setup.title}>
          <Col>
            <Cols items={ALTERSTAY.setup.items} />
          </Col>
        </Section>

        <Section
          id="interface"
          title={ALTERSTAY.interface.title}
          text={ALTERSTAY.interface.text}
          gap="large"
        >
          <Col>
            <Cols items={ALTERSTAY.interface.steps} />
          </Col>
          {ALTERSTAY.interface.pics.map((pic) => fig(pic))}
        </Section>

        <Section id="phone" title={ALTERSTAY.phone.title} text={ALTERSTAY.phone.text}>
          {fig(ALTERSTAY.phone.pic)}
        </Section>

        <Section id="owners" title={ALTERSTAY.owners.title} text={ALTERSTAY.owners.text}>
          {fig(ALTERSTAY.owners.pic)}
        </Section>

        <Section
          id="system"
          title={ALTERSTAY.system.title}
          text={ALTERSTAY.system.text}
          gap="large"
        >
          {ALTERSTAY.system.pics.map((pic) => fig(pic))}
        </Section>

        <Section
          id="illustrations"
          title={ALTERSTAY.illustrations.title}
          text={ALTERSTAY.illustrations.text}
        >
          {fig(ALTERSTAY.illustrations.pic)}
        </Section>

        <Section id="live" title={ALTERSTAY.live.title} text={ALTERSTAY.live.text}>
          {fig(ALTERSTAY.live.pic)}
        </Section>

        <SiteVisit art={SLUG} slug={SLUG} href={ALTERSTAY_URL} label={ALTERSTAY.live.website} />

        <Col>
          <aside className="pj-note" aria-labelledby="note-title">
            <h2 id="note-title">{ALTERSTAY.note.title}</h2>
            <Paragraphs items={[ALTERSTAY.note.text]} />
          </aside>
        </Col>

        <ReadNext slug="wine-adore-app" {...SHARED.readNext} />
      </ProjectPage>
      <ImageViewer projects={[viewable(SLUG, ALTERSTAY.title, list)]} initial={initial} />
      <ProjectJsonLd
        path={ALTERSTAY_PATH}
        name={ALTERSTAY.title}
        description={ALTERSTAY.lede}
        image="/assets/work/alterstay-web-app-cover-16x9-1920.webp"
      />
    </>
  );
}
