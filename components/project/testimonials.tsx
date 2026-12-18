import { SHOW_TESTIMONIALS, SHARED, TESTIMONIALS } from "@/lib/farmacare-pages";

/** "What people said": three screenshots of real messages. Hidden by one flag (SHOW_TESTIMONIALS in
 *  lib/farmacare-pages.ts) until the owner confirms each person agreed, or blurs names and faces. */
export function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null;
  return (
    <section className="pj-wide pj-section pj-said-section" aria-labelledby="said-title">
      <h2 id="said-title">{SHARED.testimonialsTitle}</h2>
      <p className="pj-sub">{SHARED.testimonialsSub}</p>
      <ul className="pj-said">
        {TESTIMONIALS.map((item) => (
          <li key={item.file} data-ratio={item.ratio === "3 / 1" ? "wide" : undefined}>
            <figure>
              <div className="pj-said-pic">
                <picture>
                  <img
                    src={`/assets/work/${item.file}-full.webp`}
                    alt={item.alt}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <picture className="pj-said-frost">
                <source type="image/avif" srcSet={`/assets/work/${item.file}-frost-fluid.avif`} />
                <img
                  src={`/assets/work/${item.file}-frost-fluid.webp`}
                  alt=""
                  width={960}
                  height={160}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>
                <span className="pj-said-who">{item.who}</span>
                <span className="pj-said-meta">{item.meta}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
