import { outbound } from "@/lib/analytics";
import { WINE_ADORE_LINKS } from "@/lib/wine-adore-pages";
import { Icon } from "../icon";

/** "Live on the App Store and Google Play": a panel (hairline, 28px corners, the site's grain blooming from its foot,
 *  as the testimonials and the closing card) with three white tiles floating on it: the two official badges, equal
 *  height and centered in equal cells (Apple's and Google's files, never recolored or redrawn; the tiles leave more
 *  than their clear space), and under them Wine Adore's own wordmark with "Visit wineadore.com". Each is one link
 *  that opens in a new tab. */
export function StoreLinks({
  appStore,
  googlePlay,
  website,
}: {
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
    <div className="pj-live">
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
  );
}
