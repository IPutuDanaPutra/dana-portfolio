// The GEMASTIK page's hero: a lantern at 2 a.m. Inline SVG, so it costs no request and uses the page's font.
// A deep night panel (the aurora in its top right corner and the grain are CSS, see gemastik.css), white
// line work and one warm flame, the only warm color on the page. Two compositions, 21:9 and 5:4, one of them
// shown by the CSS breakpoint (the hidden one is out of the accessibility tree). Colors are classes; the
// strict CSP has no style attribute. The flame breathes and three stars twinkle, both off for reduced motion.

const LABEL = "LENTERA · A RECOVERY COMPANION";
const LINE = "The hour a recovery product has to work.";

/** The lantern drawn once on a 120 x 280 grid, its top ring at the origin's top middle. */
function Lantern({ id }: { id: string }) {
  return (
    <g className="lt-lantern">
      <defs>
        <linearGradient id={`${id}-flame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd60a" />
          <stop offset="1" stopColor="#ff9f0a" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd60a" stopOpacity=".3" />
          <stop offset=".5" stopColor="#ff9f0a" stopOpacity=".08" />
          <stop offset="1" stopColor="#ff9f0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="lt-glow" cx={60} cy={170} r={210} fill={`url(#${id}-glow)`} />
      <g className="lt-line">
        <circle cx={60} cy={14} r={11} />
        <path d="M60 25v14" />
        <path d="M18 106l14-60h56l14 60z" />
        <path d="M26 106v118h68V106" />
        <path className="lt-faint" d="M44 106v118M76 106v118" />
        <path d="M14 224h92v20H14z" />
      </g>
      <path
        className="lt-flame"
        d="M60 128c-15 17-17 38-5 49a17 17 0 0 0 10 0c12-11 10-32-5-49z"
        fill={`url(#${id}-flame)`}
      />
    </g>
  );
}

const stars = [
  [610, 64, 1.6, 0.5],
  [700, 150, 1.3, 0.35],
  [790, 52, 1.6, 0.4],
  [470, 40, 1.2, 0.3],
  [760, 300, 1.3, 0.3],
  [800, 214, 1.5, 0.35],
  [520, 330, 1.2, 0.25],
] as const;

export function LanternHero() {
  return (
    <div className="lt-art">
      <svg
        className="lt-desktop"
        viewBox="0 0 840 360"
        role="img"
        aria-label="A lantern glowing at 2 a.m."
      >
        {stars.map(([x, y, r, o], i) => (
          <circle
            key={i}
            className={i % 3 === 0 ? "lt-star lt-twinkle" : "lt-star"}
            cx={x}
            cy={y}
            r={r}
            opacity={o}
          />
        ))}
        <text className="lt-label" x={46} y={78}>
          {LABEL}
        </text>
        <text className="lt-time" x={42} y={206}>
          02:00
        </text>
        <text className="lt-line-text" x={48} y={250}>
          {LINE}
        </text>
        <g transform="translate(528 52)">
          <Lantern id="lt-d" />
        </g>
      </svg>
      <svg
        className="lt-mobile"
        viewBox="0 0 400 320"
        role="img"
        aria-label="A lantern glowing at 2 a.m."
      >
        {stars.slice(0, 5).map(([x, y, r, o], i) => (
          <circle
            key={i}
            className={i % 3 === 0 ? "lt-star lt-twinkle" : "lt-star"}
            cx={(x - 380) * 0.8 + 24}
            cy={y * 0.7 + 12}
            r={r}
            opacity={o}
          />
        ))}
        <text className="lt-label lt-label-sm" x={24} y={40}>
          {LABEL}
        </text>
        <g transform="translate(248 56) scale(.62)">
          <Lantern id="lt-m" />
        </g>
        <text className="lt-time lt-time-sm" x={20} y={262}>
          02:00
        </text>
        <text className="lt-line-text lt-line-sm" x={24} y={292}>
          {LINE}
        </text>
      </svg>
    </div>
  );
}
