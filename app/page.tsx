import { Avatar } from "@/components/avatar";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { EntryItem } from "@/components/entry-item";
import { RolesTooltip } from "@/components/roles-tooltip";
import { SectionHeading } from "@/components/section-heading";
import { projects, writings } from "@/lib/content";

export default function Home() {
  return (
    <>
      <EdgeFade edge="top" />
      <EdgeFade edge="bottom" />
      <main>
        <header className="intro">
          <Avatar />
          <div>
            <h1>
              {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size signature mark */}
              <img
                className="signature"
                src="/assets/signature.png"
                alt="Dana"
                width={88}
                height={32}
              />
            </h1>
            <RolesTooltip
              roles="Product Designer, Design System Architect, DesignOps, Design Engineer"
              title="Designer across the product lifecycle"
              text="Fluent in product design, design systems, and design operations. Design engineering is the next step, currently AI-powered: prototypes that carry ideas toward engineering handoff."
            />
          </div>
        </header>

        <p className="lede">
          Dana transforms products, and the people who build them. From banking to government to
          health, the work centers on clarity in complex, regulated environments. Beyond the
          product, that work has reached more than 750 rising designers through mentoring; it has
          also started and built communities in Bali where product design, research, and engineering
          learn from one another.
        </p>

        <section>
          <SectionHeading>Projects</SectionHeading>
          {projects.map((p) => (
            <EntryItem key={p.href} entry={p} />
          ))}
        </section>

        <section>
          <SectionHeading>Writings</SectionHeading>
          {writings.map((w) => (
            <EntryItem key={w.href} entry={w} />
          ))}
        </section>

        <footer>
          <span>© {new Date().getFullYear()} I Putu Dana Putra</span>
          <a href="mailto:danaputu09@gmail.com">danaputu09@gmail.com</a>
        </footer>

        <CursorLabel />
      </main>
    </>
  );
}
