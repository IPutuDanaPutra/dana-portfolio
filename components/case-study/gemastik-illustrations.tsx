import type { ReactNode } from "react";
import { CardArt } from "./art-card";
import { Glyph } from "./glyph";

// The GEMASTIK page's illustrations. Same rules as illustrations.tsx (BRI): flat shapes with a hairline, no
// shadows or gradients, inline SVG so they cost no request, colors and strokes are classes in
// app/mentoring/gemastik/gemastik.css (the strict CSP has no style attribute). Apple colors carry meaning:
// indigo is the night, orange the urge (the one warm color), blue the app and what helps, green what is safe
// and free. One moves, gently: the 2 a.m. peak pulses (off for reduced motion). Each picture is 400x180 with a label for screen readers.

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
      <rect className="il-night" x={28} y={8} width={344} height={132} rx={14} />
      {[
        [58, 34, 1.6],
        [86, 54, 1.2],
        [112, 28, 1.4],
        [276, 22, 1.4],
        [292, 84, 1.2],
        [352, 90, 1.4],
        [366, 50, 1.2],
      ].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} className="il-star" cx={x} cy={y} r={r} />
      ))}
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

/** The hard version of the idea (left card of the questions Shift): at night the user alone carries the weight
 *  of opening an app that sits closed. */
export function LoadAtNight() {
  return (
    <CardArt label="At night a person carries a heavy weight alone, with a closed phone waiting beside them">
      {[
        [30, 22, 1.5],
        [52, 56, 1.2],
        [214, 70, 1.4],
        [226, 28, 1.2],
      ].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} className="il-star" cx={x} cy={y} r={r} />
      ))}
      <Glyph className="il-c-indigo" name="moon" x={192} y={6} size={22} />
      <rect className="il-weight" x={74} y={22} width={48} height={26} rx={9} />
      <circle className="il-ink" cx={98} cy={64} r={18} />
      <Glyph className="il-on" name="user-round" x={88} y={54} size={20} />
      <rect className="il-card il-dash" x={150} y={44} width={34} height={44} rx={9} />
      <Glyph className="il-c-soft" name="smartphone" x={157} y={54} size={20} />
      <rect className="il-bar-b" x={158} y={78} width={18} height={3} rx={1.5} />
    </CardArt>
  );
}

/** The gentle version (right card): rules are written in daylight, calm, and the app acts on them at night. */
export function RulesInDaylight() {
  return (
    <CardArt label="Rules are written by day, when the user is calm, and a locked app acts on them later, at night">
      <Glyph className="il-c-soft il-sun" name="sun" x={22} y={6} size={22} />
      <rect className="il-blue" x={20} y={38} width={40} height={40} rx={13} />
      <Glyph className="il-on" name="clipboard-check" x={29} y={47} size={22} />
      <path className="il-link il-s-blue il-flow" d="M70 58H150m-6-6 6 6-6 6" />
      <Glyph className="il-c-indigo" name="moon" x={176} y={6} size={22} />
      <rect className="il-green-solid" x={170} y={38} width={40} height={40} rx={13} />
      <Glyph className="il-on" name="lock" x={179} y={47} size={22} />
      <circle className="il-star" cx={214} cy={24} r={1.4} />
      <circle className="il-star" cx={150} cy={22} r={1.2} />
    </CardArt>
  );
}
