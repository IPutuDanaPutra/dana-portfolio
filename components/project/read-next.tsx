import { publishedWork } from "@/lib/work";
import { WorkCard } from "../work/work-card";

/** "Read next": one card of another project, built like the cards of /work. */
export function ReadNext({ slug, title, sub }: { slug: string; title: string; sub: string }) {
  const project = publishedWork().find((p) => p.slug === slug);
  if (!project) return null;
  return (
    <section className="pj-col pj-next" aria-labelledby="next-title">
      <h2 id="next-title">{title}</h2>
      <p className="pj-next-sub">{sub}</p>
      <WorkCard
        project={project}
        ratio="16x9"
        size="wide"
        level={3}
        sizes="(min-width: 692px) 644px, calc(100vw - 40px)"
      />
    </section>
  );
}
