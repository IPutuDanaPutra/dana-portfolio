import { Glyph } from "./glyph";

// The four decision illustrations. Inline SVG, so they cost no request, follow the page's font and
// colors (classes in case-study.css, no inline style) and scale with their panel. Each is one
// 280x120 picture with a short label for screen readers; the text inside only repeats it.

const W = 280;
const H = 120;

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className="il" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** 38 slides on one side, short methods that each end in an output on the other. */
export function PracticeOverLecture() {
  return (
    <Frame label="A stack of 38 slides replaced by three short methods, each ending in an output">
      {[2, 1, 0].map((i) => (
        <rect
          key={i}
          className="il-card"
          x={16 + i * 8}
          y={32 - i * 8}
          width={64}
          height={44}
          rx={8}
        />
      ))}
      <rect className="il-bar" x={42} y={40} width={22} height={5} rx={2.5} />
      <rect className="il-bar il-soft" x={42} y={52} width={34} height={4} rx={2} />
      <rect className="il-bar il-soft" x={42} y={61} width={28} height={4} rx={2} />
      <text className="il-text" x={48} y={98} textAnchor="middle">
        38 slides
      </text>
      <Glyph className="il-faint" name="arrow-right" x={104} y={42} size={20} />
      <text className="il-text" x={176} y={19} textAnchor="middle">
        Method
      </text>
      <text className="il-text" x={238} y={19} textAnchor="middle">
        Output
      </text>
      {[0, 1, 2].map((row) => {
        const y = 30 + row * 30;
        return (
          <g key={row}>
            <rect className="il-card" x={146} y={y} width={60} height={24} rx={8} />
            <rect className="il-bar il-soft" x={156} y={y + 10} width={40} height={4} rx={2} />
            <path className="il-line" d={`M210 ${y + 12}h10`} />
            <rect className="il-fill" x={224} y={y} width={30} height={24} rx={8} />
            <Glyph className="il-on" name="check" x={232} y={y + 4} size={16} />
          </g>
        );
      })}
    </Frame>
  );
}

/** One everyday case (a restaurant bill) threaded through slide, example and prompt, then their own. */
export function OneCaseStartToFinish() {
  const nodes = [
    { name: "Slide", glyph: "presentation", x: 88 },
    { name: "Example", glyph: "book-open", x: 136 },
    { name: "Prompt", glyph: "sparkles", x: 184 },
  ] as const;
  return (
    <Frame label="A restaurant-bill case runs through a slide, an example and a prompt, then the group's own challenge">
      <path className="il-line il-thick" d="M44 52H206" />
      <circle className="il-fill" cx={30} cy={52} r={16} />
      <Glyph className="il-on" name="receipt" x={21} y={43} size={18} />
      <text className="il-text" x={30} y={86} textAnchor="middle">
        Split a bill
      </text>
      {nodes.map((node) => (
        <g key={node.name}>
          <rect className="il-card il-ring" x={node.x - 17} y={35} width={34} height={34} rx={10} />
          <Glyph className="il-ink" name={node.glyph} x={node.x - 9} y={43} size={18} />
          <text className="il-text" x={node.x} y={86} textAnchor="middle">
            {node.name}
          </text>
        </g>
      ))}
      <path className="il-line il-thick" d="M201 52h20" />
      <path className="il-line il-thick" d="m216 46 6 6-6 6" />
      <rect className="il-dashed" x={228} y={33} width={40} height={38} rx={12} />
      <Glyph className="il-ink" name="target" x={239} y={43} size={18} />
      <text className="il-text" x={248} y={86} textAnchor="middle">
        Their own
      </text>
    </Frame>
  );
}

/** Many possible features narrow to the smallest complete path, with three things set beside it. */
export function CutTheScope() {
  const rows = [
    { count: 7, y: 16 },
    { count: 5, y: 34 },
    { count: 3, y: 52 },
  ];
  const outputs = [
    { glyph: "list-checks", label: "Ranked features" },
    { glyph: "flask-conical", label: "1 assumption" },
    { glyph: "ruler", label: "2 success criteria" },
  ] as const;
  return (
    <Frame label="Many features narrow to the smallest path; features are ranked, one assumption is named and two success criteria are set">
      <path className="il-funnel" d="M16 8H132L90 66H58Z" />
      {rows.map((row) =>
        Array.from({ length: row.count }, (_, i) => (
          <circle
            key={`${row.y}-${i}`}
            className="il-dot"
            cx={74 + (i - (row.count - 1) / 2) * 15}
            cy={row.y + 4}
            r={4}
          />
        )),
      )}
      <circle className="il-fill" cx={74} cy={72} r={5} />
      <rect className="il-fill" x={34} y={88} width={80} height={22} rx={11} />
      <text className="il-text il-on-text" x={74} y={103} textAnchor="middle">
        Smallest path
      </text>
      {outputs.map((out, i) => (
        <g key={out.label}>
          <rect className="il-card" x={140} y={14 + i * 32} width={130} height={26} rx={9} />
          <Glyph className="il-ink" name={out.glyph} x={148} y={19 + i * 32} size={16} />
          <text className="il-text il-strong" x={170} y={31 + i * 32}>
            {out.label}
          </text>
        </g>
      ))}
    </Frame>
  );
}

/** Only the client's licensed tools are allowed, so the demos were rebuilt around them. */
export function ClientsRules() {
  return (
    <Frame label="Only BRI-licensed AI tools are allowed; demos were rebuilt around them">
      <Glyph className="il-ink" name="shield-check" x={14} y={16} size={60} />
      <text className="il-title" x={90} y={40}>
        BRI-licensed
      </text>
      <text className="il-title il-soft-text" x={90} y={58}>
        tools only
      </text>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect className="il-card il-ring" x={90 + i * 36} y={72} width={28} height={28} rx={9} />
          <Glyph className="il-ink" name="sparkles" x={95 + i * 36} y={77} size={18} />
          <circle className="il-fill" cx={116 + i * 36} cy={74} r={6} />
          <Glyph className="il-on" name="check" x={112 + i * 36} y={70} size={8} />
        </g>
      ))}
      <rect className="il-dashed" x={162} y={72} width={28} height={28} rx={9} />
      <Glyph className="il-faint" name="ban" x={167} y={77} size={18} />
      <text className="il-text" x={202} y={91}>
        Demos rebuilt
      </text>
    </Frame>
  );
}
