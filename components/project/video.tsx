/** A self-hosted video in the same 20px frame as the figures, with its caption under it. Nothing is downloaded until
 *  the visitor presses play (`preload="none"`; only the poster loads), so the page's weight and Lighthouse score do not
 *  change. The file is an MP4 (H.264 + AAC) in public/assets/work/; the CSP's `default-src 'self'` covers it. */
export function ProjectVideo({
  src,
  poster,
  w,
  h,
  label,
  caption,
}: {
  src: string;
  poster: string;
  w: number;
  h: number;
  /** What the video is, for screen readers. */
  label: string;
  caption?: string;
}) {
  return (
    <figure className="pj-figure">
      <div className="pj-frame">
        <video
          className="pj-video"
          controls
          playsInline
          preload="none"
          poster={`/assets/work/${poster}`}
          width={w}
          height={h}
          aria-label={label}
        >
          <source src={`/assets/work/${src}`} type="video/mp4" />
        </video>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
