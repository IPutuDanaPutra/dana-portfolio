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

const WORK_OG = {
  url: "/assets/work/farmacare-design-system-og-1200x630.jpg",
  width: 1200,
  height: 630,
  alt: "A grid of Farmacare design system components: buttons, chips, badges, colour, input, typography, price and table row.",
};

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
    images: [WORK_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: WORK_META_TITLE,
    description: WORK_LEDE,
    images: [WORK_OG.url],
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

        <ul className="work-grid" data-page="">
          {projects.map((project, i) => (
            <li key={project.slug} data-size={project.layout}>
              <WorkCard
                project={project}
                level={2}
                size={project.layout}
                ratio={project.layout === "wide" ? "16x9" : "16x10"}
                sizes="(min-width: 692px) 644px, calc(100vw - 48px)"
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
      <WorkJsonLd projects={projects} />
    </>
  );
}
