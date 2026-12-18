/** The soft ends of a drifting strip: a white shade over a progressive blur (see .strip-fade in globals.css). */
export function StripFade({ side }: { side: "left" | "right" }) {
  return (
    <span className={`strip-fade ${side}`} aria-hidden="true">
      {Array.from({ length: 6 }, (_, n) => (
        <i key={n} />
      ))}
    </span>
  );
}
