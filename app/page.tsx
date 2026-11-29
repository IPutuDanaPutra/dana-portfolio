import { Avatar } from "@/components/avatar";
import { CursorLabel } from "@/components/cursor-label";
import { EdgeFade } from "@/components/edge-fade";
import { EntryItem } from "@/components/entry-item";
import { RolesTooltip } from "@/components/roles-tooltip";
import { SectionHeading } from "@/components/section-heading";
import { projects, trusted, writings } from "@/lib/content";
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

        <section className="trusted">
          <h2>Organizations that have trusted the work</h2>
          <p>
            From government institutions and banks to technology companies, academies, and
            universities.
          </p>
          <div className="trusted-logos">
            {trusted.map((row, r) => (
              <ul key={r}>
                {row.map((org) => (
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
            ))}
          </div>
        </section>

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
          <span>
            © {new Date().getFullYear()} {PERSON_NAME}
          </span>
          <a href="mailto:danaputu09@gmail.com">danaputu09@gmail.com</a>
        </footer>

        <CursorLabel />
      </main>
    </>
  );
}
