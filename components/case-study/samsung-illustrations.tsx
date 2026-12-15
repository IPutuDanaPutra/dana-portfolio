import type { ReactNode } from "react";
import { Glyph } from "./glyph";

// The Samsung page's pictures. Same rules as illustrations.tsx (BRI): flat shapes with a hairline, no shadows
// or gradients, inline SVG so they cost no request, colors and strokes are classes (shared `il-*` in
// case-study.css, the rest in app/mentoring/samsung-solve-for-tomorrow/samsung.css; the strict CSP has no style
// attribute). The page's colors carry meaning: green is CUbots and what the team built, blue is the mentor's
// questions, ink is the mentor. Each picture has a short label for screen readers; the text inside it only
// names the parts. Two move, gently (the touch ripple, the question that travels around the loop); both stop
// for reduced motion. No student, school or team is drawn or named.

/** The small pictures inside the two cards of a Shift (240x96). */
function Card({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="il il-card-art" viewBox="0 0 240 96" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** The table top both pictures share: a plane in perspective with a front edge. */
const Table = () => (
  <>
    <path className="il-table" d="M20 74 62 40H220L178 74Z" />
    <path className="il-table-edge" d="M20 74H178V81H20ZM178 74 220 40V47L178 81Z" />
  </>
);

/** Any flat surface: an ordinary table with a book and a cup on it. */
export function PlainSurface() {
  return (
    <Card label="A plain table top with a book and a cup on it">
      <Table />
      <path className="il-card" d="M72 62 82 54H112L102 62Z" />
      <path className="il-table-edge" d="M72 62H102V65.5H72ZM102 62 112 54V57.5L102 65.5Z" />
      <rect className="il-card" x={140} y={50} width={12} height={11} rx={3} />
      <ellipse className="il-table" cx={146} cy={50.5} rx={6} ry={2.4} />
      <path className="il-link il-s-soft" d="M152 53h2a2.5 2.5 0 0 1 0 5h-2" />
    </Card>
  );
}

/** A touchscreen: the same table with a small projector lighting a screen onto it, and a touch ripple. */
export function ProjectedScreen() {
  return (
    <Card label="The same table top with a small projector beside it, lighting a screen onto the table where a finger touches it">
      <Table />
      <path className="il-beam" d="M60 33 112 46 88 70Z" />
      <path className="il-link il-s-green-soft" d="M60 33 112 46M60 38 88 70" />
      <path className="il-screen" d="M88 70 112 46H190L166 70Z" />
      <rect className="il-ink" x={16} y={20} width={44} height={26} rx={8} />
      <circle className="il-lens" cx={60} cy={33} r={7} />
      <circle className="il-lens-core" cx={60} cy={33} r={3} />
      <rect className="il-bar-w" x={24} y={29} width={12} height={4} rx={2} />
      <rect className="il-bar-w" x={24} y={36} width={20} height={3} rx={1.5} />
      <circle className="il-ripple il-ripple-a" cx={146} cy={57} r={5} />
      <circle className="il-ripple il-ripple-b" cx={146} cy={57} r={5} />
      <circle className="il-gr" cx={146} cy={57} r={3.4} />
    </Card>
  );
}

const Person = ({ x, name, ink }: { x: number; name: string; ink?: boolean }) => (
  <g>
    <circle className={ink ? "il-ink" : "il-card"} cx={x} cy={48} r={20} />
    <Glyph
      className={ink ? "il-on" : "il-c-soft"}
      name={ink ? "user-round" : "users"}
      x={x - 10}
      y={38}
      size={20}
    />
    <text className="il-text il-strong" x={x} y={88} textAnchor="middle">
      {name}
    </text>
  </g>
);

/** Spoon-feeding: the mentor has the idea and hands a finished answer across, one way. */
export function HandedOver() {
  return (
    <Card label="The mentor, who holds the idea, hands a finished solution across to the team in one direction">
      <Person x={36} name="Mentor" ink />
      <Person x={204} name="Team" />
      <Glyph className="il-c-ink" name="lightbulb" x={24} y={4} size={20} />
      <Glyph className="il-c-faint" name="lightbulb" x={192} y={4} size={20} />
      <path className="il-link il-s-ink" d="M62 48H174m-6-6 6 6-6 6" />
      <rect className="il-card" x={92} y={34} width={56} height={28} rx={9} />
      <Glyph className="il-c-ink" name="file-text" x={100} y={40} size={16} />
      <rect className="il-bar-a" x={120} y={42} width={20} height={4} rx={2} />
      <rect className="il-bar-b" x={120} y={50} width={14} height={4} rx={2} />
    </Card>
  );
}

/** Asking: a question goes to the team, their own words come back, and the idea lights up on their side. */
export function AskedBack() {
  return (
    <Card label="The mentor asks a question, the team answers in its own words, and the idea lights up on the team's side">
      <Person x={36} name="Mentor" ink />
      <Person x={204} name="Team" />
      <Glyph className="il-c-faint" name="lightbulb" x={24} y={4} size={20} />
      <Glyph className="il-c-green" name="lightbulb" x={192} y={4} size={20} />
      <path className="il-link il-s-blue" d="M66 36Q120 6 170 34" />
      <path className="il-blue" d="M174 36 165.3 35.1 168.7 29.1Z" />
      <path className="il-link il-s-green" d="M174 60Q120 90 70 62" />
      <path className="il-green-solid" d="M66 60 74.7 61 71.3 67Z" />
      <circle className="il-blue" cx={120} cy={22} r={10} />
      <Glyph className="il-on" name="speech-question" x={114} y={16} size={12} />
      <circle className="il-green-solid" cx={120} cy={74} r={10} />
      <Glyph className="il-on" name="message-square" x={114} y={68} size={12} />
      <circle className="il-run" cx={0} cy={0} r={3.2} />
    </Card>
  );
}

/** The five Design Thinking steps as a path; the recap's questions cover the first two. */
export function QuestionPath({ steps }: { steps: readonly string[] }) {
  const x = (i: number) => 44 + i * 78;
  return (
    <svg
      className="il il-wide il-path"
      viewBox="0 0 400 84"
      role="img"
      aria-label={`The ${steps.length} Design Thinking steps in a row, ${steps.join(", ")}; the first-week recap's questions cover the first two`}
    >
      <rect className="il-thread" x={x(0)} y={29} width={x(1) - x(0)} height={2} rx={1} />
      <rect className="il-bar-b" x={x(1)} y={29} width={x(4) - x(1)} height={2} rx={1} />
      {steps.map((name, i) => (
        <g key={name}>
          {i < 2 ? (
            <>
              <circle className="il-blue" cx={x(i)} cy={30} r={15} />
              <Glyph
                className="il-on"
                name="message-circle-question"
                x={x(i) - 8}
                y={22}
                size={16}
              />
            </>
          ) : (
            <>
              <circle className="il-card il-dash" cx={x(i)} cy={30} r={15} />
              <text className="il-num il-num-soft" x={x(i)} y={34} textAnchor="middle">
                {i + 1}
              </text>
            </>
          )}
          <text
            className={i < 2 ? "il-text il-strong" : "il-text"}
            x={x(i)}
            y={64}
            textAnchor="middle"
          >
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
