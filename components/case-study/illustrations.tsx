import { Glyph } from "./glyph";

// The four decision illustrations. Inline SVG, so they cost no request, follow the page's font and scale with
// their panel; colors are a few of Apple's system colors through gradients from <IllustrationDefs /> (rendered once per
// page) and classes in case-study.css, never inline style. Each picture is 280x132 with a short label for
// screen readers; the text inside only repeats it. Two of them move (the thread of the case, the funnel);
// every loop stops for reduced motion.

const W = 280;
const H = 132;

/** The few Apple system colors the pictures use: blue marks what matters, indigo the AI, green a check; the
 *  rest is gray and ink. */
const APPLE = {
  blue: "#007aff",
  indigo: "#5856d6",
  green: "#34c759",
  ink: "#3a3a3c",
} as const;

const lighten = (hex: string, by = 0.3) => {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) =>
    Math.round(((n >> shift) & 255) + (255 - ((n >> shift) & 255)) * by)
      .toString(16)
      .padStart(2, "0");
  return `#${channel(16)}${channel(8)}${channel(0)}`;
};

/** Gradients every picture shares. Zero-size, not display:none (browsers skip
 *  gradients defined inside a hidden SVG). */
export function IllustrationDefs() {
  return (
    <svg className="cs-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(APPLE).map(([name, color]) => (
          <linearGradient id={`cs-g-${name}`} x1="0" y1="0" x2="0" y2="1" key={name}>
            <stop offset="0" stopColor={lighten(color)} />
            <stop offset="1" stopColor={color} />
          </linearGradient>
        ))}
        <linearGradient id="cs-g-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.92" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id="cs-g-thread" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={APPLE.blue} />
          <stop offset="1" stopColor={APPLE.indigo} />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className="il" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

type Box = { x: number; y: number; width: number; height: number; rx: number };

/** A soft shadow without an SVG filter (filters are costly to paint while the page scrolls): two faint
 *  rounded rectangles, a little larger and lower than the shape. */
const Shadow = ({ x, y, width, height, rx }: Box) => (
  <>
    <rect className="il-sh" x={x - 2} y={y + 2} width={width + 4} height={height + 4} rx={rx + 2} />
    <rect
      className="il-sh il-sh-2"
      x={x - 1}
      y={y + 3}
      width={width + 2}
      height={height + 2}
      rx={rx + 1}
    />
  </>
);

/** A glass card: translucent white, white rim, soft shadow. */
const Glass = (props: Box) => (
  <>
    <Shadow {...props} />
    <rect className="il-glass" fill="url(#cs-g-glass)" {...props} />
  </>
);

/** 38 slides on one side, short methods that each end in an output on the other. */
export function PracticeOverLecture() {
  const rows = [
    { hue: "blue", glyph: "pencil" },
    { hue: "blue", glyph: "users" },
    { hue: "blue", glyph: "list-checks" },
  ] as const;
  return (
    <Frame label="A stack of 38 slides replaced by three short methods, each ending in an output">
      {[2, 1, 0].map((i) => (
        <Glass key={i} x={14 + i * 7} y={36 - i * 7} width={64} height={48} rx={10} />
      ))}
      <rect className="il-bar-a" x={26} y={46} width={22} height={5} rx={2.5} />
      <rect className="il-bar-b" x={26} y={57} width={40} height={4} rx={2} />
      <rect className="il-bar-b" x={26} y={66} width={32} height={4} rx={2} />
      <circle cx={80} cy={26} r={12} fill="url(#cs-g-ink)" />
      <text className="il-num" x={80} y={30} textAnchor="middle">
        38
      </text>
      <text className="il-text" x={46} y={108} textAnchor="middle">
        38 slides
      </text>
      <circle className="il-glass" cx={110} cy={62} r={12} fill="url(#cs-g-glass)" />
      <Glyph className="il-c-blue" name="arrow-right" x={102} y={54} size={16} />
      <text className="il-text" x={166} y={18} textAnchor="middle">
        Method
      </text>
      <text className="il-text" x={241} y={18} textAnchor="middle">
        Output
      </text>
      {rows.map((row, i) => {
        const y = 26 + i * 33;
        return (
          <g key={row.glyph}>
            <Glass x={134} y={y} width={64} height={26} rx={9} />
            <Glyph className={`il-c-${row.hue}`} name={row.glyph} x={142} y={y + 6} size={14} />
            <rect className="il-bar-b" x={161} y={y + 11} width={28} height={4} rx={2} />
            <path className={`il-link il-s-${row.hue}`} d={`M202 ${y + 13}h12`} />
            <>
              <Shadow x={218} y={y} width={46} height={26} rx={9} />
              <rect x={218} y={y} width={46} height={26} rx={9} fill={`url(#cs-g-${row.hue})`} />
            </>
            <Glyph className="il-on" name="check" x={228} y={y + 5} size={16} />
            <rect className="il-bar-w" x={247} y={y + 11} width={11} height={4} rx={2} />
          </g>
        );
      })}
    </Frame>
  );
}

/** One everyday case (a restaurant bill) threaded through slide, example and prompt, then their own.
 *  A light runs along the thread and each stop answers it. */
export function OneCaseStartToFinish() {
  const nodes = [
    { name: "Slide", glyph: "presentation", hue: "blue", x: 88 },
    { name: "Example", glyph: "book-open", hue: "blue", x: 136 },
    { name: "Prompt", glyph: "sparkles", hue: "indigo", x: 184 },
  ] as const;
  return (
    <Frame label="A restaurant-bill case runs through a slide, an example and a prompt, then the group's own challenge">
      <rect x={30} y={58} width={218} height={4} rx={2} fill="url(#cs-g-thread)" />
      <circle className="il-ring il-s-blue il-ping il-ping-0" cx={30} cy={60} r={22} />
      <circle cx={30} cy={60} r={17} fill="url(#cs-g-ink)" />
      <Glyph className="il-on" name="receipt" x={21} y={51} size={18} />
      <text className="il-text" x={30} y={98} textAnchor="middle">
        Split a bill
      </text>
      {nodes.map((node, i) => (
        <g key={node.name}>
          <circle
            className={`il-ring il-s-${node.hue} il-ping il-ping-${i + 1}`}
            cx={node.x}
            cy={60}
            r={26}
          />
          <>
            <Shadow x={node.x - 18} y={42} width={36} height={36} rx={11} />
            <rect
              x={node.x - 18}
              y={42}
              width={36}
              height={36}
              rx={11}
              fill={`url(#cs-g-${node.hue})`}
            />
          </>
          <Glyph className="il-on" name={node.glyph} x={node.x - 9} y={51} size={18} />
          <text className="il-text" x={node.x} y={98} textAnchor="middle">
            {node.name}
          </text>
        </g>
      ))}
      <path className="il-link il-s-blue" d="M206 60h14m-5-5 5 5-5 5" />
      <circle className="il-ring il-s-blue il-ping il-ping-4" cx={248} cy={60} r={24} />
      <rect
        className="il-glass il-dash"
        x={229}
        y={41}
        width={38}
        height={38}
        rx={12}
        fill="url(#cs-g-glass)"
      />
      <Glyph className="il-c-blue" name="target" x={239} y={51} size={18} />
      <text className="il-text" x={248} y={98} textAnchor="middle">
        Their own
      </text>
      <circle className="il-halo il-run" cx={30} cy={60} r={11} />
      <circle className="il-pulse il-run" cx={30} cy={60} r={5.5} />
    </Frame>
  );
}

/** Many possible features narrow to the smallest complete path; three things are set beside it. Features
 *  keep dropping into the funnel. */
export function CutTheScope() {
  const rows = [
    { count: 7, y: 24, keep: [1, 3, 5] },
    { count: 5, y: 40, keep: [1, 2, 3] },
    { count: 3, y: 56, keep: [0, 1, 2] },
  ];
  const palette = ["blue", "indigo"] as const;
  const outputs = [
    { glyph: "list-checks", hue: "blue", label: "Ranked features" },
    { glyph: "flask-conical", hue: "indigo", label: "1 assumption" },
    { glyph: "ruler", hue: "blue", label: "2 success criteria" },
  ] as const;
  return (
    <Frame label="Many features narrow to the smallest path; features are ranked, one assumption is named and two success criteria are set">
      <path className="il-sh il-sh-2" d="M18 12H130L96 76H52Z" transform="translate(0 3)" />
      <path
        className="il-glass"
        d="M18 12H130L96 76H52Z"
        fill="url(#cs-g-glass)"
        strokeLinejoin="round"
      />
      {rows.map((row, r) =>
        Array.from({ length: row.count }, (_, i) => (
          <circle
            key={`${r}-${i}`}
            className={row.keep.includes(i) ? undefined : "il-dot-off"}
            fill={
              row.keep.includes(i) ? `url(#cs-g-${palette[(i + r) % palette.length]})` : undefined
            }
            cx={74 + (i - (row.count - 1) / 2) * 14}
            cy={row.y}
            r={4.2}
          />
        )),
      )}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          className={`il-fall il-fall-${i}`}
          fill={`url(#cs-g-${palette[(i * 2 + 1) % palette.length]})`}
          cx={62 + i * 12}
          cy={14}
          r={3.6}
        />
      ))}
      <circle className="il-ring il-s-blue il-breathe" cx={74} cy={86} r={9} />
      <circle cx={74} cy={86} r={6} fill="url(#cs-g-blue)" />
      <rect x={32} y={100} width={84} height={22} rx={11} fill="#1d1d1f" />
      <text className="il-pill-text" x={74} y={115} textAnchor="middle">
        Smallest path
      </text>
      {outputs.map((out, i) => {
        const y = 14 + i * 36;
        return (
          <g key={out.label}>
            <Glass x={140} y={y} width={132} height={30} rx={11} />
            <rect x={146} y={y + 5} width={20} height={20} rx={6} fill={`url(#cs-g-${out.hue})`} />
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
          d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
          fill="url(#cs-g-blue)"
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
          <>
            <Shadow x={96 + i * 36} y={78} width={30} height={30} rx={9} />
            <rect x={96 + i * 36} y={78} width={30} height={30} rx={9} fill="url(#cs-g-indigo)" />
          </>
          <Glyph className="il-on" name="sparkles" x={102 + i * 36} y={84} size={18} />
          <circle
            cx={123 + i * 36}
            cy={80}
            r={7}
            fill="url(#cs-g-green)"
            stroke="#fff"
            strokeWidth={1.5}
          />
          <Glyph className="il-on" name="check" x={119.5 + i * 36} y={76.5} size={7} />
        </g>
      ))}
      <rect
        className="il-glass il-dash il-red"
        x={168}
        y={78}
        width={30}
        height={30}
        rx={9}
        fill="url(#cs-g-glass)"
      />
      <Glyph className="il-c-red" name="ban" x={174} y={84} size={18} />
      <Glass x={204} y={84} width={70} height={20} rx={10} />
      <text className="il-tag" x={239} y={98} textAnchor="middle">
        Demos rebuilt
      </text>
    </Frame>
  );
}
