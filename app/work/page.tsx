import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { Icon } from "@/components/icon";
import { SiteFooter } from "@/components/site-footer";
import { BackButton } from "@/components/work/back-button";
import { ImageViewer } from "@/components/work/image-viewer";
import { WorkCard } from "@/components/work/work-card";
import { WorkJsonLd } from "@/components/work/work-json-ld";
import { outbound } from "@/lib/analytics";
import { EMAIL, SITE_NAME } from "@/lib/site";
import {
  publishedWork,
  WORK_CLOSING,
  WORK_LEDE,
  WORK_META_TITLE,
  WORK_PAGE_TITLE,
  WORK_PATH,
} from "@/lib/work";
import "./work.css";

type Props = { searchParams: Promise<{ project?: string | string[]; image?: string | string[] }> };

export const metadata: Metadata = {
  title: WORK_META_TITLE,
  description: WORK_LEDE,
  alternates: { canonical: WORK_PATH },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: WORK_META_TITLE,
    description: WORK_LEDE,
    url: WORK_PATH,
    locale: "en_US",
  },
  twitter: { card: "summary", title: WORK_META_TITLE, description: WORK_LEDE },
};

const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value);

export default async function WorkPage({ searchParams }: Props) {
  const projects = publishedWork();
  if (!projects.length) notFound(); // nothing is published: the page does not exist yet

  const viewable = projects.flatMap((p) =>
    p.images ? [{ slug: p.slug, title: p.title, images: p.images }] : [],
  );
  const query = await searchParams;
  const slug = first(query.project);
  const n = Number.parseInt(first(query.image) ?? "1", 10);
  const initial =
    slug && viewable.some((p) => p.slug === slug) ? { slug, n: Number.isNaN(n) ? 1 : n } : null;
  const mail = `mailto:${EMAIL}`;

  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="work-page">
        <BackButton />
        <h1>{WORK_PAGE_TITLE}</h1>
        <p className="work-lede">{WORK_LEDE}</p>

        <ul className="work-grid" data-page="">
          {projects.map((project, i) => (
            <li key={project.slug} data-size={project.layout}>
              <WorkCard
                project={project}
                level={2}
                size={project.layout}
                ratio={project.layout === "wide" ? "16x9" : "16x10"}
                sizes={
                  project.layout === "wide"
                    ? "(min-width: 960px) 912px, 100vw"
                    : "(min-width: 960px) 444px, (min-width: 640px) 50vw, 100vw"
                }
                priority={i === 0}
              />
            </li>
          ))}
        </ul>

        {/* one link, `mailto:` the owner's address: the whole card is its target (the link's ::after covers it) */}
        <section className="work-closing">
          <div className="work-closing-copy">
            <h2>{WORK_CLOSING.title}</h2>
            <p>{WORK_CLOSING.sub}</p>
          </div>
          <a
            className="work-cta"
            href={mail}
            data-cursor-text="Send an email"
            {...outbound("work", mail, "closing")}
          >
            {WORK_CLOSING.button}
            <span className="work-cta-arrow" aria-hidden="true">
              <Icon name="arrow-up-right" />
            </span>
          </a>
        </section>

        <SiteFooter />
        <CursorLabel />
      </main>
      <ImageViewer projects={viewable} initial={initial} />
      <WorkJsonLd projects={projects} />
    </>
  );
}
