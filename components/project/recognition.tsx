import type { OrgLogo } from "@/lib/content";
import { OrgLogos } from "../org-logos";

/** The recognition card of a project page, built like the work cards: a white face (the "Winner" pill, the award in big
 *  type, who organised it, and the organisers' logos) with the Mentoring cards' noise rising from its lower edge, and
 *  under it, tucked into the same radius, a soft gray extension with the line of support. The logos are the home
 *  page's own logo links (`OrgLogos`): gray at rest, in color on hover, with the same tooltip. */
export function Recognition({
  winner,
  award,
  organisers,
  logos,
  supportTitle,
  support,
}: {
  winner: string;
  award: string;
  organisers: string;
  logos: OrgLogo[];
  supportTitle: string;
  support: string;
}) {
  return (
    <div className="pj-recognition">
      <div className="pj-recognition-face">
        <p className="pj-recognition-pill">{winner}</p>
        <h3>{award}</h3>
        <p className="pj-recognition-text">{organisers}</p>
        <OrgLogos logos={logos} className="pj-recognition-logos" />
      </div>
      <div className="pj-recognition-foot">
        <p className="pj-recognition-label">{supportTitle}</p>
        <p className="pj-recognition-text">{support}</p>
      </div>
    </div>
  );
}
