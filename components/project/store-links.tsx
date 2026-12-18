import { outbound } from "@/lib/analytics";
import { WINE_ADORE_LINKS } from "@/lib/wine-adore-pages";
import { Icon } from "../icon";

/** "Live on the App Store and Google Play": a panel (hairline, 28px corners, the site's grain rising from its foot,
 *  as the testimonials and the closing card) holding one button per store and a quiet link to the website. The
 *  buttons are plain text: the official badges are the owner's to supply (Apple's and Google's rules forbid
 *  redrawing them), and they drop into the same two cells. All three open in a new tab. */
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
    { name: appStore, sub: "iOS", href: WINE_ADORE_LINKS.appStore },
    { name: googlePlay, sub: "Android", href: WINE_ADORE_LINKS.googlePlay },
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
              <span className="pj-store-text">
                <span className="pj-store-name">{store.name}</span>
                <span className="pj-store-sub">{store.sub}</span>
              </span>
              <span className="pj-store-go" aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <a
        className="pj-live-site"
        href={WINE_ADORE_LINKS.website}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-text="Open wineadore.com"
        {...outbound("wine-adore-app", WINE_ADORE_LINKS.website, "website")}
      >
        {website}
        <Icon name="arrow-up-right" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
