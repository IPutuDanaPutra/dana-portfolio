import { orgLabel, type OrgLogo } from "@/lib/content";

/** A wall of organization logos. Each logo links to the organization and shows a CSS-only tooltip
 *  (favicon + site, or @handle on Instagram) on hover or keyboard focus; no JavaScript. */
export function OrgLogos({ logos, className = "" }: { logos: OrgLogo[]; className?: string }) {
  return (
    <ul className={`trusted-logos ${className}`.trim()}>
      {logos.map((org) => (
        <li key={org.name}>
          <a className="org-link" href={org.href} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG/WebP, next/image does not help */}
            <img
              className="org-logo"
              src={org.src}
              alt={org.name}
              width={org.width}
              height={org.height}
              loading="lazy"
              decoding="async"
            />
            <span className="org-tip" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- 16px favicon */}
              <img src={org.icon} alt="" width={16} height={16} loading="lazy" decoding="async" />
              <span>{orgLabel(org.href)}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
