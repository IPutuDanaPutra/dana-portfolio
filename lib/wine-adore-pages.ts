import type { Col, Glance, Pic, Stat } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the Wine Adore App page, from the owner's handoff of 2026-12-18. The copy is final
// (verbatim, first person except the note, which speaks as the team): change a string only when the owner says so.
// Pictures are baked by docs/tools/bake-project-images.py into public/assets/work/. The only strings that are not
// from the package are the alt texts of the three decision pictures (they have no caption). The store badges are
// the official files (Apple's and Google's marketing resources, self-hosted in public/assets/badges/).

export const WINE_ADORE_PATH = `${WORK_PATH}/wine-adore-app`;

/** Where Wine Adore lives. Dana owns all three; they open in a new tab. */
export const WINE_ADORE_LINKS = {
  appStore: "https://apps.apple.com/id/app/wine-adore/id6479387760",
  googlePlay: "https://play.google.com/store/apps/details?id=com.wineadore.wine&hl=id",
  website: "https://wineadore.com/",
} as const;

export const WINE_ADORE = {
  eyebrow: "Wine Adore App · Singapore",
  title: "Wine Adore App",
  lede: "A wine marketplace for Singapore. I designed the MVP and the design system behind its app and website, then took it to the App Store and Google Play.",
  glance: [
    { label: "Role", value: "Founding Product Designer and Design System Architect" },
    { label: "Platform", value: "iOS, Android, web" },
    { label: "Market", value: "Singapore" },
  ] satisfies Glance,
  hero: {
    file: "wine-adore-app-hero-mvp-shop-scan-home-wine-detail-corkage-fee",
    w: 2880,
    h: 1620,
    caption: "The MVP: shop, scan, home, wine detail and corkage fee.",
  } satisfies Pic,
  result: {
    title: "The result",
    lead: "More than 1,000 customers came fast. Monthly revenue stayed steady in the first two months.",
    stats: [
      { n: "1,000+", text: "Customers acquired rapidly." },
      {
        n: "8–14K",
        text: "SGD a month in revenue, steady through the first two months after launch.",
      },
      { n: "2", text: "App stores. Live on the App Store and Google Play." },
    ] satisfies Stat[],
  },
  context: {
    title: "Context",
    text: [
      "Wine Adore is a wine marketplace in Singapore. People buy bottles and have them delivered. They find restaurants that let them bring their own wine. They keep a digital cellar and book tasting events.",
      "All of it lives in one app for iOS and Android, with a website on the same foundations.",
    ],
  },
  role: {
    title: "My role",
    text: [
      "I joined as the founding product designer and the design system architect, so the product and its design foundation took shape together.",
      "I led the full product development process for the MVP, from the first wireframes to the screens that shipped on the App Store and Google Play. I also designed the design system: the tokens, the components and the rules for using them. The app and the website both build on it.",
    ],
  },
  mvp: {
    title: "The MVP, in three jobs",
    jobs: [
      {
        title: "Shop",
        text: "Browse, search and filter wines. Open one to see its description, food pairing, rating and price. Order with delivery.",
      },
      {
        title: "Corkage fee",
        text: "Find a restaurant that lets you bring your own bottle. Each card shows the venue’s corkage policy up front.",
      },
      {
        title: "Events",
        text: "Book a tasting or a masterclass. The commitment fee returns as store credit.",
      },
    ] satisfies Col[],
    pic: {
      file: "wine-adore-app-mvp-onboarding-home-shop-scan-corkage-events",
      w: 2880,
      h: 1320,
      caption: "Onboarding, home, shop, label scan, corkage fee and events.",
    } satisfies Pic,
  },
  decisionsTitle: "Key decisions",
  decisions: [
    {
      title: "Scan the bottle to find the wine",
      text: "Point the camera at a label and the app finds the wine. A clear frame guides the shot. While it reads, the loading screen tells a wine joke, so the wait feels short. The result is one sheet with the wine, its rating, its price and two actions: See details and Add to cart. A bottle on the table becomes an order in three steps.",
      pic: {
        file: "wine-adore-app-decision-scan-the-bottle-to-find-the-wine",
        w: 2400,
        h: 1800,
        alt: "The scan in three steps: frame the label, wait with a wine joke, then see the wine and add it to the cart.",
      },
    },
    {
      title: "The corkage policy sits on the venue card",
      text: "Each card shows the venue, the travel time, the rating and the price. A band at the bottom holds the corkage policy and expands for the details. People compare venues and their policies in one glance, without opening each one.",
      pic: {
        file: "wine-adore-app-decision-corkage-policy-on-the-venue-card",
        w: 2400,
        h: 1800,
        alt: "A venue card with the corkage policy in a band at its bottom, next to the screen it belongs to.",
      },
    },
    {
      title: "Every state is designed",
      text: "Real use is full of edge cases, so each one has a state. Discounted wines show the old price and the new one. Sold-out wines and events say so. A wrong password gets a calm, specific message and a way to reset it. A guest can skip the login and still browse.",
      pic: {
        file: "wine-adore-app-decision-every-state-is-designed",
        w: 2400,
        h: 1800,
        alt: "Three states: a discounted wine, a sold-out event and a wrong-password message.",
      },
    },
  ] satisfies (Col & { pic: Pic })[],
  system: {
    title: "The design system",
    text: [
      "I built one system for the app and the website. Colour, type, shape and components are shared, so both feel like one product. The accent, #C86E7A, is also the theme colour of wineadore.com.",
      "Below is a selection, rebuilt from the Figma file with its real tokens.",
    ],
    pics: [
      {
        file: "wine-adore-app-design-system-foundations-colour-type-shape-elevation",
        w: 2880,
        h: 2232,
        caption: "Foundations: semantic colour tokens, Plus Jakarta Sans, shape and elevation.",
      },
      {
        file: "wine-adore-app-design-system-controls-buttons-fields-toggle-chips",
        w: 2880,
        h: 1205,
        caption: "Controls: buttons, text field states, toggle, checkbox, taste scale and chips.",
      },
      {
        file: "wine-adore-app-design-system-patterns-cards-home-top-bar-navigation-snackbar",
        w: 2880,
        h: 1479,
        caption: "Patterns: wine and venue cards, home, top bar, bottom navigation and snackbar.",
      },
    ] satisfies Pic[],
  },
  web: {
    title: "The same foundations on the web",
    text: [
      "The system does not stop at the app. The website, wineadore.com, is built on the same foundations: the same accent, the same rounded pills, chips and cards, and the same calm layout, adapted to a larger screen. A customer who moves from the app to the web finds the same product.",
    ],
    pic: {
      file: "wine-adore-app-website-shop-on-desktop-and-phone",
      w: 2880,
      h: 1620,
      caption: "wineadore.com: the shop on desktop and on a phone.",
    } satisfies Pic,
  },
  live: {
    title: "Live on the App Store and Google Play",
    // The badges' own wording (their alt text); "Visit wineadore.com" is the owner's.
    appStore: "Download on the App Store",
    googlePlay: "Get it on Google Play",
    website: "Visit wineadore.com",
  },
  note: {
    title: "A note on what shipped",
    text: "Soon after the release, the team adjusted some features after recalculating their cost and re-assessing the scope of each feature against how people actually used the app. The screens in this study show the MVP design and may differ from the live app.",
  },
} as const;
