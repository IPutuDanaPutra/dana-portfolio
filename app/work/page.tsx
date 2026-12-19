import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { Icon } from "@/components/icon";
import { SiteFooter } from "@/components/site-footer";
import { BackButton } from "@/components/work/back-button";
import { WorkCard } from "@/components/work/work-card";
import { WorkJsonLd } from "@/components/work/work-json-ld";
import { outbound } from "@/lib/analytics";
import { EMAIL, OG_IMAGE, SITE_NAME } from "@/lib/site";
import {
  publishedWork,
  WORK_CLOSING,
  WORK_EXPERIENCE,
  WORK_LEDE,
  WORK_META_TITLE,
  WORK_PAGE_TITLE,
  WORK_PATH,
  WORK_SIZES,
} from "@/lib/work";
import "./work.css";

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
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: WORK_META_TITLE,
    description: WORK_LEDE,
    images: [OG_IMAGE.url],
  },
};

export default function WorkPage() {
  const projects = publishedWork();
  if (!projects.length) notFound(); // nothing is published: the page does not exist yet

  const mail = `mailto:${EMAIL}`;

  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main className="work-page">
        <BackButton />
        <h1>{WORK_PAGE_TITLE}</h1>
        <p className="work-lede">{WORK_LEDE}</p>

        <section className="work-section" aria-labelledby="work-experience">
          <div className="work-section-head">
            <h2 id="work-experience">{WORK_EXPERIENCE.title}</h2>
            <p>{WORK_EXPERIENCE.description}</p>
          </div>
          {/* two cards a row, all 16:9 and half width, so every row is full and equal */}
          <ul className="work-grid" data-page="">
            {projects.map((project, i) => (
              <li key={project.slug} data-size="half">
                <WorkCard
                  project={project}
                  level={3}
                  size="half"
                  ratio="16x9"
                  sizes={WORK_SIZES.half}
                  priority={i < 2}
                />
              </li>
            ))}
          </ul>
        </section>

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
      <WorkJsonLd projects={projects} />
    </>
  );
}
