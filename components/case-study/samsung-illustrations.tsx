// The Samsung page's pictures. The hero is the package's dark panel (a small robot projecting a touchscreen,
// a question mark, the word "Why?"), drawn inline so it costs no request and follows the page's font; there
// are two drawings (wide and 5:4) and CSS shows one, so phones never lay out the wide one. White lines on a
// deep base with the page's aurora in the corner. Colors and strokes are classes in
// app/mentoring/samsung-solve-for-tomorrow/samsung.css (the strict CSP has no style attribute). Two things
// move, gently: the projector's beam runs toward the screen and the question mark floats; both stop for
// reduced motion. The podium is plain HTML (Podium in teaching-blocks.tsx), not a picture.

const stars = [
  [640, 70, 2, 0.5],
  [720, 140, 1.5, 0.35],
  [820, 60, 2, 0.4],
  [700, 430, 1.5, 0.3],
  [1130, 60, 2, 0.45],
  [1190, 470, 1.5, 0.35],
  [760, 490, 1.5, 0.3],
  [1080, 500, 1.5, 0.25],
  [610, 250, 1.5, 0.3],
] as const;

/** The robot, its beam and the touchscreen, on the package's 1260x540 grid (the mobile drawing moves it). */
function Robot() {
  return (
    <>
      <g className="ch-line">
        <rect x={850} y={170} width={130} height={108} rx={26} />
        <path d="M880 278v14M950 278v14" />
        <path d="M865 292h30M935 292h30" />
        <path d="M915 170v-14" />
        <circle cx={915} cy={146} r={8} />
        <circle cx={990} cy={222} r={9} />
        <path className="ch-beam" d="M999 214L1148 116M999 230L1148 330" />
        <rect className="ch-screen" x={1148} y={110} width={74} height={226} rx={12} />
        <circle className="ch-touch" cx={1185} cy={170} r={14} />
        <circle className="ch-touch" cx={1185} cy={262} r={14} />
      </g>
      <circle className="ch-dot" cx={1185} cy={170} r={5} />
      <circle className="ch-dot" cx={1185} cy={262} r={5} />
      <circle className="ch-dot" cx={885} cy={222} r={9} />
      <circle className="ch-dot" cx={945} cy={222} r={9} />
      <text className="ch-q" x={800} y={150}>
        ?
      </text>
    </>
  );
}

export function CubotsHero({ alt }: { alt: string }) {
  return (
    <figure className="cs-cubots">
      <svg
        className="ch-wide"
        viewBox="0 0 1260 540"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={alt}
      >
        <defs>
          <radialGradient id="ch-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity=".18" />
            <stop offset=".6" stopColor="#fff" stopOpacity=".05" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {stars.map(([x, y, r, o]) => (
          <circle key={`${x}-${y}`} className="ch-star" cx={x} cy={y} r={r} opacity={o} />
        ))}
        <circle cx={1000} cy={240} r={260} fill="url(#ch-glow)" />
        <Robot />
        <text className="ch-eyebrow" x={84} y={132}>
          CUBOTS · A LEARNING BUDDY FOR CLASSROOMS
        </text>
        <text className="ch-why" x={80} y={318}>
          Why?
        </text>
        <text className="ch-sub" x={86} y={378}>
          The question that comes before the answer.
        </text>
      </svg>
      <svg className="ch-tall" viewBox="0 0 800 640" role="img" aria-label={alt}>
        <defs>
          <radialGradient id="ch-glow-m" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity=".18" />
            <stop offset=".6" stopColor="#fff" stopOpacity=".05" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[
          [80, 70, 2, 0.5],
          [190, 150, 1.5, 0.35],
          [330, 60, 2, 0.4],
          [720, 60, 2, 0.45],
          [60, 330, 1.5, 0.3],
          [400, 230, 1.5, 0.3],
        ].map(([x, y, r, o]) => (
          <circle key={`${x}-${y}`} className="ch-star" cx={x} cy={y} r={r} opacity={o} />
        ))}
        <circle cx={470} cy={220} r={270} fill="url(#ch-glow-m)" />
        <g transform="translate(-520 -20)">
          <Robot />
        </g>
        <text className="ch-eyebrow ch-eyebrow-m" x={56} y={388}>
          CUBOTS · A LEARNING BUDDY
        </text>
        <text className="ch-why ch-why-m" x={48} y={536}>
          Why?
        </text>
        <text className="ch-sub ch-sub-m" x={56} y={612}>
          The question that comes before the answer.
        </text>
      </svg>
    </figure>
  );
}
