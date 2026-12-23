import { SITE_URL } from "./site";

// The "Selected work" section of the home page and the /work page. The projects are the Farmacare ones (owner's
// handoff of 2026-12-17) and Wine Adore App (handoff of 2026-12-18); a `case` project is published once its page ships.

export const WORK_TITLE = "Selected work";
export const WORK_DESCRIPTION = "Products and systems built for real use.";
export const WORK_PATH = "/work";
export const WORK_PAGE_TITLE = "Products and systems";
export const WORK_LEDE =
  "A selection of projects across product design and design systems. Each starts with a real problem and ends with the result.";
export const WORK_META_TITLE = "Products and systems | I Putu Dana Putra";
/** /work tells three chapters; a chapter with no published project is not shown. */
export type WorkSection = "work" | "campus" | "lead";
export const WORK_SECTIONS: readonly {
  key: WorkSection;
  eyebrow: string;
  title: string;
  description: string;
}[] = [
  {
    key: "work",
    eyebrow: "2023 to today",
    title: "Designing products, and the systems behind them",
    description:
      "From the first wireframe to the shipped screen, and the design systems that keep a product consistent as it grows.",
  },
  {
    key: "campus",
    eyebrow: "University years",
    title: "Where it all began",
    description:
      "Learning by building. While still at university I started ventures of my own, and learned how products, teams and people come together by doing.",
  },
  {
    key: "lead",
    eyebrow: "University years to today",
    title: "Leading beyond the screen",
    description:
      "From visual director at university to assistant project manager and project manager: guiding designers, shaping the visual direction, and taking websites and apps live.",
  },
];
export const WORK_CLOSING = {
  title: "Have a project in mind?",
  sub: "I would be glad to hear about it.",
  button: "Get in touch",
};

/** `case`: a project page at /work/<slug> (keep it unpublished until the page ships); `ext`: a live site or store page, in a new tab. */
export type WorkKind = "case" | "ext";

export type WorkImage = { src: string; alt: string; caption: string };

/** The black strip under a card: one figure in bold and the sentence that finishes it (two lines at most on a half card). */
export type WorkImpact = { figure: string; text: string };

export type WorkProject = {
  slug: string;
  title: string;
  /** The chapter of /work it belongs to. */
  section: WorkSection;
  kind: WorkKind;
  /** `wide` spans both columns of /work; keep `half` tiles in pairs between wides so every row is full. */
  layout: "wide" | "half";
  published: boolean;
  /** File stem of its baked pictures in public/assets/work/ (see docs/tools/bake-work-cards.py). */
  art: string;
  /** The label of the cursor over the card; "See details" when absent. */
  cursorText?: string;
  /** The strip under the card; every figure is on the project's page. */
  impact?: WorkImpact;
  /** Order on the home page. */
  featured?: 1 | 2 | 3 | 4;
  href?: string;
};

export const workProjects: WorkProject[] = [
  {
    slug: "farmacare-design-system",
    section: "work",
    title: "Farmacare Autonomous Design System",
    kind: "case",
    layout: "half",
    published: true,
    art: "farmacare-design-system",
    impact: {
      figure: "Over 95% faster",
      text: "from brief to working interface, on‑brand from the start.",
    },
    featured: 1,
    href: "/work/farmacare-design-system",
  },
  {
    slug: "farmacare-ocr",
    section: "work",
    title: "Farmacare OCR",
    kind: "case",
    layout: "half",
    published: true,
    art: "farmacare-ocr",
    impact: {
      figure: "49% less time",
      text: "to enter an invoice at the median, up to 73% at best.",
    },
    featured: 2,
    href: "/work/farmacare-ocr",
  },
  {
    slug: "wine-adore-app",
    section: "work",
    title: "Wine Adore App",
    kind: "case",
    layout: "half",
    published: true,
    art: "wine-adore-app",
    impact: {
      figure: "1,000+ customers",
      text: "won quickly, with steady monthly revenue of SGD 8–14K.",
    },
    featured: 3,
    href: "/work/wine-adore-app",
  },
  {
    slug: "alterstay-web-app",
    section: "work",
    title: "Alterstay Web App",
    kind: "case",
    layout: "half",
    published: true,
    art: "alterstay-web-app",
    impact: {
      figure: "Under 7 months",
      text: "to market, with $1.5M\u00A0USD in gross income.",
    },
    featured: 4,
    href: "/work/alterstay-web-app",
  },
  // Chapter 2: the university years. INSPIX is the owner's own startup (2021); its strip says what it won, from the
  // owner's handoff of 2026-12-21 (Rookie Innovator Challenge, the Ministry of Industry's support).
  {
    slug: "inspix-technologies-web-app",
    section: "campus",
    title: "INSPIX Technologies Web App",
    kind: "case",
    layout: "half",
    published: true,
    art: "inspix-technologies-web-app",
    impact: {
      figure: "Indonesia Ministry of Industry backing,",
      text: "and Rookie Innovator Challenge winner.",
    },
    href: "/work/inspix-technologies-web-app",
  },
  {
    slug: "basra-mobile-app",
    section: "campus",
    title: "BASRA Mobile App",
    kind: "case",
    layout: "half",
    published: true,
    art: "basra-mobile-app",
    impact: {
      figure: "Central Bank of Indonesia collaboration,",
      text: "backed by Bali’s governments.",
    },
    href: "/work/basra-mobile-app",
  },
  {
    slug: "finstar-mobile-app",
    section: "campus",
    title: "FinStar Mobile App",
    kind: "case",
    layout: "half",
    published: true,
    art: "finstar-mobile-app",
    impact: {
      figure: "Highest score in Binar Academy’s assessment,",
      text: "4.9\u00a0out\u00a0of\u00a05.",
    },
    href: "/work/finstar-mobile-app",
  },
  {
    slug: "sipeta",
    section: "campus",
    title: "SIPETA",
    kind: "case",
    layout: "half",
    published: true,
    art: "sipeta",
    impact: {
      figure: "Winner of INVASI,",
      text: "a national science project competition.",
    },
    href: "/work/sipeta",
  },
  {
    slug: "vidio-live-events-and-podcasts",
    section: "campus",
    title: "Beyond the Match: Live Events and Podcasts on Vidio",
    kind: "case",
    layout: "half",
    published: true,
    art: "vidio-live-events-and-podcasts",
    impact: {
      figure: "A new home on Vidio.com",
      text: "for live events and podcasts.",
    },
    href: "/work/vidio-live-events-and-podcasts",
  },
  // Chapter 3: live sites and released apps the owner led as visual director or project manager. Each card opens the
  // live site or store page in a new tab (`ext`); covers by the owner, baked with bake-work-cards.py (stem = `art`).
  // The strips describe the owner's role in words (the titles stay in llms.txt) and give a figure each, all public:
  // Azura's own site (70% lower operating costs, a claim of the company), the Play Store listing of Karwa (500K+
  // downloads, 4.7 from 16K reviews, read 2026-12-19), EASY7's FAQ (the May crash course covers the syllabus in 5 days;
  // it is UK-based, its footer) and SIC's site (five technical units).
  {
    slug: "azura-indonesia-website",
    section: "lead",
    title: "Azura Indonesia Website",
    kind: "ext",
    layout: "half",
    published: true,
    art: "azura-indonesia-website",
    cursorText: "Visit website",
    href: "https://azuraindonesia.id/",
    impact: {
      figure: "Directed and designed the story",
      text: "of an engine that cuts fishers' costs by 70%.",
    },
  },
  {
    slug: "karwa-taxi-mobile-app",
    section: "lead",
    title: "Karwa Taxi Mobile App",
    kind: "ext",
    layout: "half",
    published: true,
    art: "karwa-taxi-mobile-app",
    cursorText: "Visit the Google Play Store",
    href: "https://play.google.com/store/apps/details?id=com.karwatechnologies.karwataxi",
    impact: {
      figure: "Supported the design team",
      text: "on Qatar's taxi app: 500K+ downloads, rated 4.7.",
    },
  },
  {
    slug: "easy7-science-web-app",
    section: "lead",
    title: "EASY7 Science Web App",
    kind: "ext",
    layout: "half",
    published: true,
    art: "easy7-science-web-app",
    cursorText: "Visit website",
    href: "https://www.easy7ibsciences.com/",
    impact: {
      figure: "Led the designers",
      text: "behind a UK platform of 5‑day IB crash courses.",
    },
  },
  {
    slug: "sic-udayana-university-website",
    section: "lead",
    title: "SIC Udayana University Website",
    kind: "ext",
    layout: "half",
    published: true,
    art: "sic-udayana-university-website",
    cursorText: "Visit website",
    href: "https://sicunud.com/",
    impact: {
      figure: "Set the direction and led design",
      text: "for a student community of five technical units.",
    },
  },
];

/** The projects a visitor may see, in gallery order. */
export const publishedWork = (): WorkProject[] => workProjects.filter((p) => p.published);

/** The home cards (four half cards, two by two), or none: fewer than three featured projects hides the section. */
export function featuredWork(): WorkProject[] {
  const cards = publishedWork()
    .filter((p) => p.featured)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
  return cards.length >= 3 ? cards : [];
}

/** Where a tile leads: the project page or Behance. */
export const workHref = (p: WorkProject) => p.href ?? WORK_PATH;
export const workUrl = (p: WorkProject) =>
  p.kind === "ext" ? (p.href ?? "") : `${SITE_URL}${workHref(p)}`;

// Pictures are public/assets/work/<art>-<kind>-<ratio>-<width>.(avif|webp), baked from the cover exports by
// docs/tools/bake-work-cards.py: the 16:9 cover (home cards and wide tiles), the 16:10 one (half tiles), and the
// frosted melt under each (the cover's last rows blurred into white; shown at the card's width, 6:1).
export type Ratio = "16x9" | "16x10";
export const COVER_WIDTHS: Record<Ratio, readonly number[]> = {
  "16x9": [480, 640, 960, 1920], // 640: a half card (314px) on a 2x screen, so the GPU gets no more pixels than it shows
  "16x10": [480, 960, 1200],
};
/** The `sizes` of a card's cover: the 644px column, or half of it (the grid is one column below 641px). */
export const WORK_SIZES = {
  wide: "(min-width: 692px) 644px, calc(100vw - 48px)",
  half: "(min-width: 692px) 314px, (min-width: 641px) calc((100vw - 64px) / 2), calc(100vw - 48px)",
} as const;
const file = (art: string, name: string) => `/assets/work/${art}-${name}`;
export const workCoverSet = (art: string, ratio: Ratio, ext: "avif" | "webp") =>
  COVER_WIDTHS[ratio].map((w) => `${file(art, `cover-${ratio}-${w}`)}.${ext} ${w}w`).join(", ");
export const workCover = (art: string, ratio: Ratio) => `${file(art, `cover-${ratio}-960`)}.webp`;
export const workFrost = (art: string, ratio: Ratio, ext: "avif" | "webp") =>
  `${file(art, `frost-fluid-${ratio}`)}.${ext}`;
