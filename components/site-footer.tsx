import { outbound } from "@/lib/analytics";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PERSON_NAME } from "@/lib/site";
import { Icon } from "./icon";

const links = [
  { label: "LinkedIn", href: LINKEDIN_URL, icon: "linkedin", cursor: "Connect on LinkedIn" },
  { label: "GitHub", href: GITHUB_URL, icon: "github", cursor: "Follow on GitHub" },
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail", cursor: "Send an email" },
] as const;

export function SiteFooter() {
  return (
    <footer>
      <span>
        © {new Date().getFullYear()} {PERSON_NAME}
      </span>
      <nav className="social" aria-label="Contact">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            aria-label={l.label}
            data-cursor-text={l.cursor}
            {...outbound("footer", l.href, l.label)}
            {...(l.label === "Email" ? {} : { target: "_blank", rel: "noopener" })}
          >
            <Icon name={l.icon} />
          </a>
        ))}
      </nav>
    </footer>
  );
}
