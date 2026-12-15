import type { ReactNode } from "react";
import { Glyph } from "./glyph";

// The GEMASTIK page's illustrations. Same rules as illustrations.tsx (BRI): flat shapes with a hairline, no
// shadows or gradients, inline SVG so they cost no request, colors and strokes are classes in
// app/mentoring/gemastik/gemastik.css (the strict CSP has no style attribute). Apple colors carry meaning:
// indigo is the night, orange the urge (the one warm color), blue the app and what helps, green what is safe
// and free. Two move, gently: the 2 a.m. peak pulses and a light runs along the commitment's arrow; both stop
// for reduced motion. Each picture is 400x180 with a label for screen readers.

function Frame({
  label,
  box = "0 0 400 180",
  children,
}: {
  label: string;
  /** The part of the 400x180 drawing to show (trims empty margin). */
  box?: string;
  children: ReactNode;
}) {
  return (
    <svg className="il il-wide" viewBox={box} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** The catch: the urge rises through the night and peaks at 2 a.m., while the app waits to be opened. */
export function TheNightCurve() {
  const top =
    "M28 140C80 140 118 134 150 100C176 72 186 50 200 50C214 50 224 72 250 100C282 134 320 140 372 140";
  return (
    <Frame
      box="0 6 400 166"
      label="The urge to gamble rises through the night and peaks at 2 a.m., while the app sits closed, waiting to be opened"
    >
      <line className="il-axis" x1={28} y1={140} x2={372} y2={140} />
      {[
        [44, "10 pm"],
        [200, "2 am"],
        [356, "6 am"],
      ].map(([x, label]) => (
        <text key={label} className="il-text" x={x} y={160} textAnchor="middle">
          {label}
        </text>
      ))}
      <path className="il-area" d={`${top}V140H28Z`} />
      <path className="il-curve" d={top} />
      <path className="il-guide" d="M200 62V140" />
      <circle className="il-halo il-peak" cx={200} cy={50} r={9} />
      <circle className="il-orange" cx={200} cy={50} r={5.5} />
      <rect className="il-ink" x={162} y={12} width={76} height={22} rx={11} />
      <Glyph className="il-on" name="moon" x={171} y={17} size={12} />
      <text className="il-pill-text" x={189} y={27}>
        2 a.m.
      </text>
      <circle className="il-orange" cx={38} cy={30} r={4} />
      <text className="il-text il-strong" x={48} y={34}>
        The urge
      </text>
      <rect className="il-card il-dash" x={298} y={26} width={44} height={44} rx={13} />
      <Glyph className="il-c-soft" name="smartphone" x={310} y={38} size={20} />
      <text className="il-text" x={320} y={88} textAnchor="middle">
        Waits to be
      </text>
      <text className="il-text" x={320} y={101} textAnchor="middle">
        opened
      </text>
    </Frame>
  );
}

/** The idea: the user sets the rules in a calm hour, and the app acts at 2 a.m. A light runs along the arrow. */
export function CommitInAdvance() {
  return (
    <Frame
      box="0 22 400 150"
      label="While calm, the user turns on blocking of gambling sites at night; at 2 a.m. the app enforces the rule on its own"
    >
      <rect className="il-card" x={14} y={30} width={158} height={112} rx={16} />
      <rect className="il-orange" x={28} y={42} width={32} height={32} rx={10} />
      <Glyph className="il-on" name="sun" x={35} y={49} size={18} />
      <text className="il-title il-sm" x={68} y={63}>
        While calm
      </text>
      <rect className="il-well" x={26} y={88} width={134} height={42} rx={11} />
      <text className="il-text il-strong" x={36} y={106}>
        Block gambling
      </text>
      <text className="il-text" x={36} y={120}>
        sites at night
      </text>
      <rect className="il-blue" x={124} y={99} width={28} height={19} rx={9.5} />
      <circle className="il-knob" cx={142.5} cy={108.5} r={7.5} />
      <text className="il-text" x={93} y={164} textAnchor="middle">
        The user decides
      </text>

      <rect className="il-ink" x={178} y={50} width={44} height={20} rx={10} />
      <text className="il-pill-text" x={200} y={64} textAnchor="middle">
        02:00
      </text>
      <path className="il-link il-s-blue" d="M182 92h30m-5-5 5 5-5 5" />
      <circle className="il-pulse il-run-short" cx={182} cy={92} r={3.5} />

      <rect className="il-card" x={228} y={30} width={158} height={112} rx={16} />
      <rect className="il-indigo" x={242} y={42} width={32} height={32} rx={10} />
      <Glyph className="il-on" name="moon" x={249} y={49} size={18} />
      <text className="il-title il-sm" x={282} y={63}>
        At 2 a.m.
      </text>
      <rect className="il-well" x={240} y={88} width={134} height={42} rx={11} />
      <Glyph className="il-c-blue" name="shield" x={249} y={99} size={20} />
      <text className="il-text il-strong" x={275} y={113}>
        Sites blocked
      </text>
      <circle className="il-green" cx={359} cy={109} r={8} />
      <Glyph className="il-on" name="check" x={353.5} y={103.5} size={11} />
      <text className="il-text" x={307} y={164} textAnchor="middle">
        The app enforces
      </text>
    </Frame>
  );
}

const scene = (tone: "green" | "blue") => (
  <>
    <rect className={`il-scene il-scene-${tone}`} width={240} height={96} />
    <circle className={`il-ring il-ring-${tone}`} cx={120} cy={48} r={38} />
    <circle className={`il-ring il-ring-${tone}`} cx={120} cy={48} r={27} />
  </>
);

/** Always free: the help in a crisis (a flame met by an extinguisher, a lifebuoy at hand). */
export function FreeScene() {
  return (
    <svg
      className="il il-scene-svg"
      viewBox="0 0 240 96"
      role="img"
      aria-label="A fire extinguisher beside a small flame and a lifebuoy: help in a crisis is always free"
    >
      {scene("green")}
      <Glyph className="il-c-orange" name="flame" x={44} y={34} size={26} />
      <circle className="il-green" cx={120} cy={48} r={22} />
      <Glyph className="il-on" name="fire-extinguisher" x={106} y={34} size={28} />
      <Glyph className="il-c-green" name="life-buoy" x={170} y={34} size={26} />
    </svg>
  );
}

/** Worth paying for: rebuilding afterward (a hammer, a house, a little comfort). */
export function PaidScene() {
  return (
    <svg
      className="il il-scene-svg"
      viewBox="0 0 240 96"
      role="img"
      aria-label="A hammer, a house and a sparkle: rebuilding afterward is worth paying for"
    >
      {scene("blue")}
      <Glyph className="il-c-blue" name="hammer" x={44} y={34} size={26} />
      <circle className="il-blue" cx={120} cy={48} r={22} />
      <Glyph className="il-on" name="house" x={106} y={34} size={28} />
      <Glyph className="il-c-blue" name="sparkles" x={170} y={34} size={26} />
    </svg>
  );
}
