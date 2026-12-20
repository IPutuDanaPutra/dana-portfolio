import type { Col, Glance, Pic, Stat } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the Alterstay Web App page, from the owner's handoff of 2026-12-20. The copy is final
// (verbatim, first person except the note, which speaks as the team): change a string only when the owner says so.
// Pictures are baked by docs/tools/bake-project-images.py into public/assets/work/; the names say what each shows.
// The only claims are the four the owner gave (a cross-functional team in under two months, MVP and market entry in
// under seven, $1.5M USD gross income, 15,000+ new web visitors): add no number. The Alterstay colours live only
// inside the pictures. Illustrator credit, always as written: Andri Nur (anuroe) Oesman (no link yet).

export const ALTERSTAY_PATH = `${WORK_PATH}/alterstay-web-app`;
export const ALTERSTAY_URL = "https://alter-stay.com/";

const CREDIT = "Andri Nur (anuroe) Oesman";

/** The meta description (the lede is 193 characters; search results cut near 160). */
export const ALTERSTAY_DESCRIPTION =
  "As founding product designer, I built the team, set up DesignOps and the design system, and took a holiday-home platform to market in under seven months.";

export const ALTERSTAY = {
  eyebrow: "Alterstay Web App · Holiday homes",
  title: "Alterstay Web App",
  lede: "A holiday-home booking platform. As its founding product designer, I built the product and design team, set up DesignOps and the design system, and took the MVP to market in under seven months.",
  glance: [
    { label: "Role", value: "Founding Product Designer" },
    { label: "Platform", value: "Web" },
    { label: "Key markets", value: "USA, Indonesia, Japan, Australia, Singapore" },
  ] satisfies Glance,
  hero: {
    file: "alterstay-web-app-hero-holiday-home-watercolour-illustrations",
    w: 1920,
    h: 1080,
    caption: `A composition made for this page. The illustrations are by ${CREDIT} and are used as he drew them.`,
  } satisfies Pic,
  result: {
    title: "The result",
    lead: "A cross-functional team in under two months, and a market entry in under seven.",
    stats: [
      {
        n: "< 2 months",
        text: "To expand the Product & Design team into a cross-functional unit of UX designers, researchers and product managers.",
      },
      { n: "< 7 months", text: "From the start to the MVP launch and market entry." },
      { n: "$1.5M USD", text: "In gross income." },
      {
        n: "15,000+",
        text: "New web visitors across the USA, Indonesia, Japan, Australia and Singapore.",
      },
    ] satisfies Stat[],
  },
  context: {
    title: "Context",
    text: [
      "Alterstay is a platform for booking holiday homes. Guests search by destination, dates and number of guests, and book stays in places such as Canggu, Yogyakarta, Sanur and Ubud. The company is based in Seminyak, Bali, and its site also covers property management, consulting and investment.",
      "I joined at the very start, so the product, the team and the design foundation took shape together.",
    ],
  },
  role: {
    title: "My role",
    text: [
      "I joined as the founding product designer. In under two months I led the rapid expansion of the Product & Design team and set up a cross-functional unit that could take on complex challenges. It now includes UX designers, researchers and product managers, which gave the team a more holistic approach to product development.",
      "I also put foundational DesignOps in place and established a robust design system. Both sped up the MVP launch, and Alterstay entered the market in under seven months.",
    ],
  },
  setup: {
    title: "Three things I set up",
    items: [
      {
        title: "The team",
        text: "UX designers, researchers and product managers, working as one cross-functional unit.",
      },
      {
        title: "DesignOps",
        text: "The foundations that let the team work the same way and move faster.",
      },
      {
        title: "The design system",
        text: "One set of tokens and components for the whole product. A selection is shown below.",
      },
    ] satisfies Col[],
  },
  interface: {
    title: "The interface",
    text: [
      "The MVP covers the guest journey from search to booking, a version for phones, and a separate site for property owners. All screens below come from the 2022–2023 design file.",
    ],
    steps: [
      {
        title: "Search",
        text: "Search by destination, dates and guests. Filter and sort the results, with the Best Value picks first.",
      },
      {
        title: "Choose",
        text: "Each property card shows the rating, the price per room per night, amenity tags and a Managed by Alterstay flag. Discounts show the old price and the new one.",
      },
      {
        title: "Book",
        text: "Pick a room and see its price per night, per week and per month, then reserve. On a phone, a short form sends an enquiry for a short or a long stay.",
      },
    ] satisfies Col[],
    pics: [
      {
        file: "alterstay-web-app-interface-search-results-and-property-page",
        w: 1920,
        h: 1200,
        caption: "Search results, and a property page with its photos, highlights and location.",
      },
      {
        file: "alterstay-web-app-interface-property-rooms-rules-and-total",
        w: 1920,
        h: 740,
        caption: "A property page, further down: rooms, house rules, and the total with Reserve.",
      },
    ] satisfies Pic[],
  },
  phone: {
    title: "On a phone",
    text: [
      "The same journey fits a phone: the search sits at the top of the home page, results stack into cards, and a short form handles enquiries for short and long stays.",
    ],
    pic: {
      file: "alterstay-web-app-on-a-phone-home-search-results-enquiry-form",
      w: 1920,
      h: 1260,
      caption: "Home and search, results, the enquiry form and the Partners page.",
    } satisfies Pic,
  },
  owners: {
    title: "For property owners",
    text: [
      "Alterstay also has a site for property owners. It sets out the services, from investment and development to day-to-day operations, and offers a free consultation. The page also carries Alterstay’s watercolour illustrations.",
    ],
    pic: {
      file: "alterstay-web-app-for-property-owners-partners-site",
      w: 1920,
      h: 1120,
      caption: "For Partners: the hero, the services for owners and the solutions.",
    } satisfies Pic,
  },
  system: {
    title: "The design system",
    text: [
      "Colour, type, shape and components are defined once and shared across the product, so every page feels like Alterstay. The palette is Police Blue, Green Alterstay and Saffron.",
      "Below is a selection from the Figma file. Colours, buttons and form controls are rebuilt from the file’s own tokens. Typography and the patterns that contain photos are cropped directly from the file. The rebuilt parts use a stand-in typeface, because the file’s own fonts are not available here.",
    ],
    pics: [
      {
        file: "alterstay-web-app-design-system-foundations-colour-and-type",
        w: 1920,
        h: 1180,
        caption: "Foundations: colour tokens and the type scale.",
      },
      {
        file: "alterstay-web-app-design-system-controls-buttons-chips-fields-price-range",
        w: 1920,
        h: 900,
        caption: "Controls: buttons, chips, text fields, accordion, selection and the price range.",
      },
      {
        file: "alterstay-web-app-design-system-patterns-property-card-search-box-benefits",
        w: 1920,
        h: 880,
        caption: "Patterns: the property card, the search box and the benefit cards.",
      },
    ] satisfies Pic[],
  },
  illustrations: {
    title: "The illustrations",
    text: [
      `Alterstay’s character comes from watercolour illustrations by ${CREDIT}. I collaborated with him on the characters and objects that appear across the product. This is a selection.`,
    ],
    pic: {
      file: "alterstay-web-app-watercolour-illustrations-by-andri-nur-oesman",
      w: 1920,
      h: 1180,
      caption: `Illustrations by ${CREDIT}. Shown as he drew them.`,
    } satisfies Pic,
  },
  live: {
    title: "From the design file to the live site",
    text: [
      "The live website, alter-stay.com, is where this work leads. The two screens below show the home page in the 2022–2023 design file and on the site today.",
    ],
    pic: {
      file: "alterstay-web-app-home-page-design-file-2022-2023-and-live-site-today",
      w: 1920,
      h: 660,
      caption: "Left: the home page in the 2022–2023 design file. Right: alter-stay.com today.",
    } satisfies Pic,
    website: "Visit alter-stay.com",
  },
  note: {
    title: "A note on versions",
    text: "The screens and components in this study come from the 2022–2023 design file. Alterstay has kept evolving since then, so today’s alter-stay.com likely differs from what you see here.",
  },
} as const;
