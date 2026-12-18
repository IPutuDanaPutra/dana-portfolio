import { outbound } from "@/lib/analytics";
import { WINE_ADORE_LINKS } from "@/lib/wine-adore-pages";
import { workCover, workCoverSet, workFrost, WORK_SIZES } from "@/lib/work";
import { Icon } from "../icon";

const ART = "wine-adore-app";

/** "Live on the App Store and Google Play": the page's closing card, built from the work cards' own recipe. The
 *  project's cover on top melts into the white through the same fluid frost, then the title (centered, on the melt's
 *  last 12px), the two official badges (Apple's and Google's files, never recolored or redrawn; equal height, centered
 *  as a pair, no boxes around them) and Wine Adore's wordmark in a light pill that links to the website. Every
 *  link opens in a new tab. */
export function StoreLinks({
  title,
  appStore,
  googlePlay,
  website,
}: {
  title: string;
  appStore: string;
  googlePlay: string;
  website: string;
}) {
  const stores = [
    {
      name: appStore,
      href: WINE_ADORE_LINKS.appStore,
      src: "/assets/badges/download-on-the-app-store-badge-black-en-us.svg",
      width: 120,
      height: 40,
    },
    {
      name: googlePlay,
      href: WINE_ADORE_LINKS.googlePlay,
      src: "/assets/badges/get-it-on-google-play-badge-en.png",
      width: 564,
      height: 168,
    },
  ];
  return (
    <section className="pj-col pj-section" aria-labelledby="live-title">
      <div className="pj-live">
        <picture className="work-cover" data-ratio="16x9">
          <source
            type="image/avif"
            srcSet={workCoverSet(ART, "16x9", "avif")}
            sizes={WORK_SIZES.wide}
          />
          <img
            src={workCover(ART, "16x9")}
            srcSet={workCoverSet(ART, "16x9", "webp")}
            sizes={WORK_SIZES.wide}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <picture className="work-frost">
          <source type="image/avif" srcSet={workFrost(ART, "16x9", "avif")} />
          <img
            src={workFrost(ART, "16x9", "webp")}
            alt=""
            width={960}
            height={160}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="pj-live-body">
          <h2 id="live-title">{title}</h2>
          <ul className="pj-stores">
            {stores.map((store) => (
              <li key={store.name}>
                <a
                  className="pj-store"
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="Open store"
                  {...outbound("wine-adore-app", store.href, store.name)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- the official badge file, self-hosted and shown as it is */}
                  <img
                    src={store.src}
                    alt={store.name}
                    width={store.width}
                    height={store.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            className="pj-site"
            href={WINE_ADORE_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="Open wineadore.com"
            {...outbound("wine-adore-app", WINE_ADORE_LINKS.website, "website")}
          >
            <span className="pj-site-text">
              {/* eslint-disable-next-line @next/next/no-img-element -- Wine Adore's own SVG wordmark, self-hosted */}
              <img
                src="/assets/work/wine-adore-app-logo-wordmark.svg"
                alt=""
                width={162}
                height={20}
                loading="lazy"
                decoding="async"
              />
              <span className="pj-site-label">{website}</span>
            </span>
            <span className="pj-store-go" aria-hidden="true">
              <Icon name="arrow-up-right" />
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
