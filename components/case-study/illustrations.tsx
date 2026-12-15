import { CardArt } from "./art-card";
import { Glyph } from "./glyph";

// The four decision illustrations. Flat and quiet on purpose: white shapes with a hairline, a few solid Apple
// colors (blue for what matters, indigo for the AI, green for a check, ink for a number), no shadows, no
// gradients, no glass. They are inline SVG, so they cost no request, follow the page's font and scale with
// their panel. Colors and strokes are classes in case-study.css (the strict CSP has no style attribute). Each
// picture is 280x132 with a short label for screen readers; the text inside only repeats it. Two of them
// move, gently: the case's thread (a light under the stops) and the funnel (the kept features glow in
// turn); both stop for reduced motion.

const W = 280;
const H = 132;

function Frame({
  label,
  box = `0 0 ${W} ${H}`,
  children,
}: {
  label: string;
  /** The part of the 280x132 drawing to show (trims empty margin). */
  box?: string;
  children: React.ReactNode;
}) {
  return (
    <svg className="il" viewBox={box} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** 38 slides on one side (a stack that is toppling), short methods that each end in an output on the other. */
export function PracticeOverLecture() {
  const rows = [
    { glyph: "pencil", y: 26 },
    { glyph: "users", y: 59 },
    { glyph: "list-checks", y: 92 },
  ] as const;
  return (
    <Frame
      box="8 0 262 118"
      label="A stack of 38 slides replaced by three short methods, each ending in an output"
    >
      <g className="il-stack">
        {[-10, -3, 5].map((tilt, i) => (
          <g key={tilt} transform={`rotate(${tilt} 48 62)`}>
            <rect className="il-card" x={16} y={36} width={64} height={48} rx={8} />
            {i === 2 ? (
              <>
                <rect className="il-bar-a" x={27} y={47} width={22} height={5} rx={2.5} />
                <rect className="il-bar-b" x={27} y={58} width={40} height={4} rx={2} />
                <rect className="il-bar-b" x={27} y={67} width={32} height={4} rx={2} />
              </>
            ) : null}
          </g>
        ))}
      </g>
      <circle className="il-ink" cx={84} cy={30} r={11} />
      <text className="il-num" x={84} y={34} textAnchor="middle">
        38
      </text>
      <text className="il-text" x={48} y={108} textAnchor="middle">
        38 slides
      </text>
      <path className="il-link il-s-blue" d="M98 68Q112 44 128 56m-6-5 6 5-7 3" />
      <text className="il-text" x={166} y={18} textAnchor="middle">
        Method
      </text>
      <text className="il-text" x={241} y={18} textAnchor="middle">
        Output
      </text>
      {rows.map((row, i) => (
        <g key={row.glyph}>
          <rect className="il-card" x={134} y={row.y} width={64} height={26} rx={13} />
          <Glyph className="il-c-blue" name={row.glyph} x={144} y={row.y + 6} size={14} />
          <rect className="il-bar-b" x={163} y={row.y + 11} width={26} height={4} rx={2} />
          <path className="il-link il-s-blue" d={`M202 ${row.y + 13}h12`} />
          <rect
            className={`il-blue il-out il-out-${i}`}
            x={218}
            y={row.y}
            width={46}
            height={26}
            rx={13}
          />
          <Glyph className="il-on" name="check" x={228} y={row.y + 5} size={16} />
          <rect className="il-bar-w" x={247} y={row.y + 11} width={11} height={4} rx={2} />
        </g>
      ))}
    </Frame>
  );
}

const CASE_PATH = "M30 88C60 88 58 52 88 52S118 88 146 88 174 52 204 52 226 88 250 88";

/** One everyday case (a restaurant bill) threaded through slide, example and prompt, then their own. The
 *  thread winds up and down; a light runs along it where the browser can run it. */
export function OneCaseStartToFinish() {
  const nodes = [
    { name: "Split a bill", glyph: "receipt", fill: "il-ink", x: 30, y: 88 },
    { name: "Slide", glyph: "presentation", fill: "il-blue", x: 88, y: 52 },
    { name: "Example", glyph: "book-open", fill: "il-blue", x: 146, y: 88 },
    { name: "Prompt", glyph: "sparkles", fill: "il-indigo", x: 204, y: 52 },
  ] as const;
  return (
    <Frame
      box="0 22 280 108"
      label="A restaurant-bill case runs through a slide, an example and a prompt, then the group's own challenge"
    >
      <path className="il-wave" d={CASE_PATH} />
      <circle className="il-case-dot" cx={0} cy={0} r={4.5} />
      {nodes.map((node) => (
        <g key={node.name}>
          <rect
            className={node.fill}
            x={node.x - 18}
            y={node.y - 18}
            width={36}
            height={36}
            rx={12}
          />
          <Glyph className="il-on" name={node.glyph} x={node.x - 9} y={node.y - 9} size={18} />
          <text className="il-text" x={node.x} y={node.y + 34} textAnchor="middle">
            {node.name}
          </text>
        </g>
      ))}
      <rect className="il-card il-dash" x={232} y={70} width={36} height={36} rx={12} />
      <Glyph className="il-c-blue" name="target" x={241} y={79} size={18} />
      <text className="il-text" x={250} y={122} textAnchor="middle">
        Their own
      </text>
    </Frame>
  );
}

/** Many possible features narrow to the smallest complete path; three things are set beside it. The kept
 *  features glow in turn. */
export function CutTheScope() {
  const rows = [
    { count: 7, y: 24, keep: [1, 3, 5] },
    { count: 5, y: 40, keep: [1, 2, 3] },
    { count: 3, y: 56, keep: [0, 1, 2] },
  ];
  const outputs = [
    { glyph: "list-checks", fill: "il-blue", label: "Ranked features" },
    { glyph: "flask-conical", fill: "il-indigo", label: "1 assumption" },
    { glyph: "ruler", fill: "il-blue", label: "2 success criteria" },
  ] as const;
  return (
    <Frame label="Many features narrow to the smallest path; features are ranked, one assumption is named and two success criteria are set">
      <path className="il-card" d="M18 12H130L96 76H52Z" strokeLinejoin="round" />
      {rows.map((row, r) =>
        Array.from({ length: row.count }, (_, i) => {
          const kept = row.keep.includes(i);
          const tone = (i + r) % 2 ? "il-indigo" : "il-blue";
          return (
            <circle
              key={`${r}-${i}`}
              className={kept ? `${tone} il-kept il-k${(i + r) % 3}` : "il-dot-off"}
              cx={74 + (i - (row.count - 1) / 2) * 14}
              cy={row.y}
              r={4.2}
            />
          );
        }),
      )}
      <circle className="il-blue" cx={74} cy={86} r={6} />
      <rect className="il-ink" x={32} y={100} width={84} height={22} rx={11} />
      <text className="il-pill-text" x={74} y={115} textAnchor="middle">
        Smallest path
      </text>
      {outputs.map((out, i) => {
        const y = 14 + i * 36;
        return (
          <g key={out.label}>
            <rect className="il-card" x={140} y={y} width={132} height={30} rx={9} />
            <rect className={out.fill} x={146} y={y + 5} width={20} height={20} rx={6} />
            <Glyph className="il-on" name={out.glyph} x={149} y={y + 8} size={14} />
            <text className="il-text il-strong" x={172} y={y + 19}>
              {out.label}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

/** Only the client's licensed tools are allowed, so the demos were rebuilt around them. */
export function ClientsRules() {
  return (
    <Frame label="Only BRI-licensed AI tools are allowed; demos were rebuilt around them">
      <svg x={14} y={18} width={68} height={68} viewBox="0 0 24 24">
        <path
          className="il-blue"
          d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        />
        <path
          d="m9 12 2 2 4-4"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <text className="il-title" x={96} y={42}>
        BRI-licensed
      </text>
      <text className="il-title il-soft-text" x={96} y={61}>
        tools only
      </text>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect className="il-indigo" x={96 + i * 36} y={78} width={30} height={30} rx={9} />
          <Glyph className="il-on" name="sparkles" x={103 + i * 36} y={85} size={16} />
          <circle className="il-green il-badge" cx={126 + i * 36} cy={78} r={6.5} />
          <Glyph className="il-on" name="check" x={121.5 + i * 36} y={73.5} size={9} />
        </g>
      ))}
      <rect className="il-card il-dash il-red" x={168} y={78} width={30} height={30} rx={9} />
      <Glyph className="il-c-red" name="ban" x={174} y={84} size={18} />
      <rect className="il-card" x={202} y={84} width={76} height={20} rx={10} />
      <text className="il-tag" x={240} y={98} textAnchor="middle">
        Demos rebuilt
      </text>
    </Frame>
  );
}

const TOWERS = [
  { x: 32, blocks: 3 },
  { x: 64, blocks: 5 },
  { x: 96, blocks: 2 },
  { x: 128, blocks: 4 },
  { x: 160, blocks: 3 },
  { x: 192, blocks: 5 },
] as const;
const FLOOR = 84;

const tower = (x: number, blocks: number, className: string) =>
  Array.from({ length: blocks }, (_, i) => (
    <rect
      key={`${x}-${i}`}
      className={className}
      x={x - 12}
      y={FLOOR - 11 * (i + 1) - 1}
      width={24}
      height={9}
      rx={3}
    />
  ));

/** Build what we can: engineers can stack almost anything, so towers of every height stand on the floor. */
export function EverythingBuildable() {
  return (
    <CardArt label="Many towers of blocks of every height: engineers can build almost anything">
      <rect className="il-floor" x={14} y={FLOOR} width={212} height={3} rx={1.5} />
      {TOWERS.map((t) => tower(t.x, t.blocks, "il-block"))}
      <Glyph className="il-c-soft" name="hammer" x={208} y={4} size={18} />
    </CardArt>
  );
}

/** Choose what we should: the same towers stand faint, one is chosen and marked, and a walker heads for it. */
export function ChosenTower() {
  return (
    <CardArt label="The same towers, faint, with one chosen and marked with a flag, and a small figure walking toward it">
      <rect className="il-floor" x={14} y={FLOOR} width={212} height={3} rx={1.5} />
      {TOWERS.map((t) =>
        t.x === 128 ? null : (
          <g key={t.x} className="il-ghost">
            {tower(t.x, t.blocks, "il-block-off")}
          </g>
        ),
      )}
      {tower(128, 4, "il-blue")}
      <Glyph className="il-c-blue il-flag" name="flag" x={116} y={FLOOR - 66} size={24} />
      <circle className="il-walk" cx={18} cy={FLOOR - 6} r={4.5} />
    </CardArt>
  );
}
