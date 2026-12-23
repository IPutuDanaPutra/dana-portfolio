/** The plate of Liquid Glass that fills its parent (the parent sets the rounded shape). Plain CSS: a small
 *  `backdrop-filter` under a white veil and a sheen (`.lg-plate` in globals.css). It used to be WebGL, which had to
 *  paint a picture of the page on the main thread and froze the first scroll for about a second. */
export function Plate() {
  return <div className="lg-plate" aria-hidden="true" />;
}
