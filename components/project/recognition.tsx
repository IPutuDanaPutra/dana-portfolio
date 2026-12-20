/** The recognition card of a project page: a small gray label, the award's name, who organised it, the organisers' logo
 *  tiles, a thin rule and the line of support. A white card in the site's language (gray hairline, the Mentoring cards'
 *  noise rising from the lower edge, no shadow: it is not a link). Logos are the files as given, in white tiles. */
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
  logos: readonly { src: string; alt: string; w: number; h: number; height: number }[];
  supportTitle: string;
  support: string;
}) {
  return (
    <div className="pj-recognition">
      <p className="pj-recognition-label">{winner}</p>
      <h3>{award}</h3>
      <p className="pj-recognition-text">{organisers}</p>
      <ul className="pj-recognition-logos">
        {logos.map((logo) => (
          <li key={logo.alt}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a small logo file, self-hosted and shown as it is */}
            <img
              src={logo.src}
              alt={logo.alt}
              width={Math.round((logo.height * logo.w) / logo.h)}
              height={logo.height}
              data-tall={logo.height > 32 ? "" : undefined}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
      <hr />
      <p className="pj-recognition-label">{supportTitle}</p>
      <p className="pj-recognition-text">{support}</p>
    </div>
  );
}
