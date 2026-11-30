import { Avatar } from "@/components/avatar";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { RolesTooltip } from "@/components/roles-tooltip";
import { SectionHeader } from "@/components/section-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkItem } from "@/components/work-item";
import {
  collaborators,
  communities,
  COLLABORATION,
  experiments,
  trusted,
  writings,
} from "@/lib/content";
import { ABOUT, PERSON_NAME, ROLES } from "@/lib/site";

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
                alt={PERSON_NAME}
                width={88}
                height={32}
              />
            </h1>
            <RolesTooltip
              roles={ROLES.join(", ")}
              title="Designer across the product lifecycle"
              text="Fluent in product design, design systems, and design operations. Design engineering is the next step, currently AI-powered: prototypes that carry ideas toward engineering handoff."
            />
          </div>
        </header>

        <p className="lede">{ABOUT}</p>

        <section>
          <SectionHeader
            title="Organizations that have trusted the work"
            description="From government institutions and banks to technology companies, academies, and universities."
          />
          <ul className="trusted-logos">
            {trusted.map((org) => (
              <li key={org.name}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, next/image does not optimize it */}
                <img
                  src={org.src}
                  alt={org.name}
                  width={org.width}
                  height={org.height}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeader
            title="Communities I built and co-initiated"
            description="Three communities in Bali. 15+ events, online and offline. 1,000+ registrations in total."
          />
          {communities.map((c) => (
            <WorkItem key={c.href} work={c} />
          ))}
          <p className="section-note">{COLLABORATION}</p>
          <ul className="trusted-logos centered">
            {collaborators.map((org) => (
              <li key={org.name}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG/WebP, next/image does not help */}
                <img
                  src={org.src}
                  alt={org.name}
                  width={org.width}
                  height={org.height}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeader title="Experiments" description="Where ideas become working things." />
          {experiments.map((e) => (
            <WorkItem key={e.href} work={e} />
          ))}
        </section>

        <section>
          <SectionHeader
            title="Writings"
            description="Notes on how design works in practice, and how it can work better."
          />
          {writings.map((w) => (
            <WorkItem key={w.href} work={w} />
          ))}
        </section>

        <SiteFooter />

        <CursorLabel />
      </main>
    </>
  );
}
