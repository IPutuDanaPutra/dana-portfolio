import { BRI_CASE_LINKED, BRI_CASE_PATH } from "./bri-case-study";
import { GEMASTIK_CASE_LINKED, GEMASTIK_CASE_PATH } from "./gemastik-case-study";
import { SAMSUNG_CASE_LINKED, SAMSUNG_CASE_PATH } from "./samsung-case-study";

type Photo = { src: string; width: number; height: number };

/** A linked piece of work shown as a row: a Lucide glyph or a profile photo, title and a one-line
 *  description. `cursor` is the label on the hover pill. */
export type Work = {
  title: string;
  href: string;
  description: string;
  cursor: string;
} & (
  | { icon: "component" | "wand-sparkles" | "file-braces" | "bot" | "cog"; photo?: never }
  | { photo: Photo; icon?: never }
);

export const experiments: Work[] = [
  {
    title: "DESIGN.md to Figma",
    href: "https://www.figma.com/community/plugin/1673736865256019639/design-md-to-figma",
    description: "DESIGN.md in, Figma foundation out.",
    icon: "component",
    cursor: "View on Figma",
  },
  {
    title: "illustration-craft",
    href: "https://github.com/IPutuDanaPutra/illustration-craft",
    description: "Guided illustration, inside ChatGPT.",
    icon: "wand-sparkles",
    cursor: "View on GitHub",
  },
  {
    title: "graphic-designer-json",
    href: "https://github.com/IPutuDanaPutra/graphic-designer-json",
    description: "On-brand AI marketing design, in JSON.",
    icon: "file-braces",
    cursor: "View on GitHub",
  },
];

export const writings: Work[] = [
  {
    title: "How I turned a static design system into an AI teammate",
    href: "https://medium.com/design-bootcamp/how-i-turned-a-static-design-system-into-an-ai-teammate-a1e87feb43a9",
    description: "A solo designer, a design system, and the leverage between them.",
    icon: "bot",
    cursor: "Read on Medium",
  },
  {
    title: "Optimize your design engine: getting started with DesignOps (even as a team of one)",
    href: "https://medium.com/optimize-your-design-engine-getting-started-with-designops-even-as-a-team-of-one-2df346595471",
    description: "A practical start to scalable DesignOps.",
    icon: "cog",
    cursor: "Read on Medium",
  },
];

/** `href` is where the logo links (the organization's site, or its Instagram when it has none) and
 *  `icon` its favicon shown in the hover tooltip (self-hosted, `public/assets/favicons`). */
export type OrgLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  href: string;
  icon: string;
  /** Tooltip title with an explicit line break, for long names: the bubble then hugs the two lines
   *  instead of stretching to its maximum width. Falls back to `name`. */
  tipName?: string;
};

const fav = (slug: string) => `/assets/favicons/${slug}.webp`;

/** Text under the favicon in the tooltip: `@handle` for Instagram, otherwise host and path without
 *  protocol, `www.` or trailing slash. */
export function orgLabel(href: string): string {
  const { hostname, pathname } = new URL(href);
  const host = hostname.replace(/^www\./, "");
  if (host === "instagram.com") return `@${pathname.split("/").filter(Boolean)[0]}`;
  return host + pathname.replace(/\/$/, "");
}

/** Logos under "Organizations that have trusted the work", in reading order. The page lays them
 *  out on a grid of equal cells (5 columns, 3 on narrow screens) and centers each one. Display
 *  size is tuned so they carry equal optical weight (heights are multiples of 4). */
export const trusted: OrgLogo[] = [
  {
    name: "Bank Indonesia",
    href: "https://www.bi.go.id/",
    icon: fav("bank-indonesia-mark"),
    src: "/assets/logos/bank-indonesia.svg",
    width: 113,
    height: 20,
  },
  {
    name: "Bank BRI",
    href: "https://bri.co.id/",
    icon: fav("bank-bri"),
    src: "/assets/logos/bank-bri.svg",
    width: 64,
    height: 24,
  },
  {
    name: "BINUS Creates",
    href: "https://binus.edu/createsgroup/",
    icon: fav("binus-creates-mark"),
    src: "/assets/logos/binus-creates.svg",
    width: 59,
    height: 40,
  },
  {
    name: "Apple Professional Learning Specialist",
    tipName: "Apple Professional\nLearning Specialist",
    href: "https://education.apple.com/tag/apls",
    icon: fav("apple"),
    src: "/assets/logos/apple-professional-learning-specialist.svg",
    width: 90,
    height: 32,
  },
  {
    name: "Samsung Solve for Tomorrow",
    href: "https://www.samsung.com/id/solvefortomorrow/",
    icon: fav("samsung"),
    src: "/assets/logos/samsung-solve-for-tomorrow.svg",
    width: 87,
    height: 36,
  },
  {
    name: "KAI Wisata",
    href: "https://kaiwisata.id/",
    icon: fav("kai-wisata"),
    src: "/assets/logos/kai-wisata.svg",
    width: 67,
    height: 32,
  },
  {
    name: "MediBuddy",
    href: "https://medibuddy.co.uk/",
    icon: fav("medibuddy"),
    src: "/assets/logos/medibuddy.svg",
    width: 107,
    height: 20,
  },
  {
    name: "EASY7 Science",
    href: "https://www.easy7ibsciences.com/",
    icon: fav("easy7"),
    src: "/assets/logos/easy7-science.svg",
    width: 83,
    height: 36,
  },
  {
    name: "Karwa",
    href: "https://www.karwa.qa/",
    icon: fav("karwa"),
    src: "/assets/logos/karwa.svg",
    width: 89,
    height: 32,
  },
  {
    name: "Wine Adore",
    href: "https://wineadore.com/",
    icon: fav("wine-adore"),
    src: "/assets/logos/wine-adore.svg",
    width: 76,
    height: 36,
  },
  {
    name: "Farmacare",
    href: "https://www.farmacare.id/",
    icon: fav("farmacare"),
    src: "/assets/logos/farmacare.svg",
    width: 102,
    height: 16,
  },
  {
    name: "Kementerian Perindustrian Republik Indonesia",
    tipName: "Kementerian Perindustrian\nRepublik Indonesia",
    href: "https://www.kemenperin.go.id/",
    icon: fav("kemenperin-mark"),
    src: "/assets/logos/kemenperin.svg",
    width: 107,
    height: 32,
  },
  {
    name: "Binar Academy",
    href: "https://www.binar.co.id/",
    icon: fav("binar"),
    src: "/assets/logos/binar.svg",
    width: 91,
    height: 24,
  },
  {
    name: "Underdogs Global",
    href: "https://underdogs.global/",
    icon: fav("underdogs"),
    src: "/assets/logos/underdogs.svg",
    width: 98,
    height: 16,
  },
  {
    name: "Uxcel",
    href: "https://uxcel.com/",
    icon: fav("uxcel"),
    src: "/assets/logos/uxcel.svg",
    width: 75,
    height: 28,
  },
];

export const communities: Work[] = [
  {
    title: "ADPList Chapter Bali",
    href: "https://www.instagram.com/adplist.bali/",
    description: "Mentorship made open to everyone in Bali.",
    photo: { src: "/assets/communities/adplist-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
  {
    title: "Friends of Figma Bali",
    href: "https://www.instagram.com/fofbali/",
    description: "Bringing Bali's designers closer to Figma's global network.",
    photo: { src: "/assets/communities/fof-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
  {
    title: "Swift Developer Community Bali",
    href: "https://www.instagram.com/helloswiftbali/",
    description: "A home for Swift developers in Bali, part of the global Swift movement.",
    photo: { src: "/assets/communities/swift-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
];

/** Intro line and logos under the communities rows. They use the logo-wall cells (one row of five from
 *  36rem, three over two with the last row centered below) at a smaller size; heights are multiples of 4.
 *  Telkom AI CoE's mark is the white lockup from its site recolored to ink (WebP at 4x density). */
export const COLLABORATION =
  "Already collaborating with other communities and organizations across Indonesia and abroad, to create impact together.";

export const collaborators: OrgLogo[] = [
  {
    name: "Fusecon Asia",
    href: "https://www.fusecon.asia/",
    icon: fav("fusecon"),
    src: "/assets/logos/fusecon-asia.svg",
    width: 80,
    height: 12,
  },
  {
    name: "Build Club AI",
    href: "https://buildclub.ai/",
    icon: fav("build-club"),
    src: "/assets/logos/build-club-ai.svg",
    width: 83,
    height: 24,
  },
  {
    name: "Telkom AI Center of Excellence",
    href: "https://ai-stage.telkomdigital.id/",
    icon: fav("telkom-ai"),
    src: "/assets/logos/telkom-ai-center-of-excellence.webp",
    width: 76,
    height: 32,
  },
  {
    name: "Service Design Indonesia",
    href: "https://servicedesign.id/",
    icon: fav("sdid"),
    src: "/assets/logos/service-design-indonesia.svg",
    width: 30,
    height: 36,
  },
  {
    name: "Indonesia Design Research",
    href: "https://www.instagram.com/indonesiadesignresearch/",
    icon: fav("instagram"),
    src: "/assets/logos/indonesia-design-research.svg",
    width: 64,
    height: 28,
  },
];

export const STORIES_TITLE = "Stories from mentoring and facilitation";
export const STORIES_DESCRIPTION =
  "A closer look at how I mentor: where it started, what we built, and what it became.";

/** A logo on a story card: an image (heights are multiples of 4, tuned for equal optical weight) or,
 *  with no file, plain text in its place. */
export type StoryLogo = { name: string; src?: string; width: number; height: number };

/** Cards in "Stories from mentoring and facilitation". Keep `title` within 40 characters and `text`
 *  within 64 so each fits two lines on the card. */
export type Story = {
  /** File name in `public/assets/stories/`, descriptive on purpose. The card shows `<image>-card-240|480.avif|webp` (1x and 2x of
   *  the 240x360 card, the frosted foot already baked in by docs/tools/bake-story-cards.py); `<image>-480.webp` is the clean picture
   *  (no foot) that the JSON-LD points at and the script reads. */
  image: string;
  /** More pictures of the story, shown in turn while the card is hovered (components/story-frames.tsx). Same files and
   *  recipe as the cover: `<name>-cover-240|480.avif|webp`, baked from docs/tools/story-frames/ with `[top]` 0. Faces must
   *  be clear and clear of the logo chip (top left, 48px tall). */
  frames: readonly string[];
  /** What the picture shows; empty while the picture is a placeholder. */
  alt: string;
  title: string;
  text: string;
  logos: StoryLogo[];
  /** The story's own page, once it exists and is published: the whole card becomes a link to it. */
  href?: string;
};

export const stories: Story[] = [
  {
    image: "bri-mentoring-workshop-mobile-banking-teams",
    frames: [
      "bri-workshop-facilitator-and-three-participants-at-laptop",
      "bri-day-2-facilitator-leaning-over-group-table",
      "bri-workshop-facilitator-pointing-at-group-laptop",
    ],
    alt: "A mentor with a microphone walks between tables in a hotel meeting room as a participant at a BRI mentoring workshop smiles at his laptop; the table sign reads Mobile Banking Platform Development.",
    title: "Mentoring BRI teams, real idea to build",
    text: "Mentored through CBL, AI Design Prototyping, and Swift.",
    logos: [
      { name: "Bank BRI", src: "/assets/logos/bank-bri.svg", width: 48, height: 18 },
      {
        name: "Apple Professional Learning Specialist",
        src: "/assets/logos/apple-professional-learning-specialist.svg",
        width: 50,
        height: 18,
      },
    ],
    href: BRI_CASE_LINKED ? BRI_CASE_PATH : undefined,
  },
  {
    image: "gemastik-xix-unair-baru-bangun-team",
    frames: [
      "gemastik-lentera-video-call-with-smiling-teammate",
      "gemastik-lentera-team-selfies-at-cafe-table",
      "gemastik-xix-third-place-and-best-paper-slides",
    ],
    alt: "Documentation of the Baru Bangun team from Universitas Airlangga working on GEMASTIK XIX: a grid of photos of the members at laptops in cafés and meeting rooms, and posing together in blue jackets.",
    title: "From jury critique to the podium",
    text: "Mentored a team to 3rd place and Best Paper, GEMASTIK XIX 2026.",
    href: GEMASTIK_CASE_LINKED ? GEMASTIK_CASE_PATH : undefined,
    logos: [
      { name: "GEMASTIK XIX", src: "/assets/logos/gemastik-xix.svg", width: 63, height: 24 },
      {
        name: "Universitas Airlangga",
        src: "/assets/logos/universitas-airlangga.webp",
        width: 24,
        height: 24,
      },
    ],
  },
  {
    image: "samsung-solve-for-tomorrow-cubots-team-poster",
    frames: [
      "samsung-solve-for-tomorrow-cubots-initial-sketch-and-3d-render",
      "samsung-solve-for-tomorrow-cubots-testing-1-toddler-at-projected-cartoon",
      "samsung-solve-for-tomorrow-cubots-testing-3-laughing-pupils",
    ],
    alt: "Poster introducing CUbots, a green frog-shaped robot mascot on lined notebook paper, with the Samsung Solve for Tomorrow and MSCS logos and the sign-off 'XoXo, Team UTMN'.",
    title: "From weeks of struggle to national 3rd",
    text: "Mentored a high school team online to 3rd place nationally.",
    href: SAMSUNG_CASE_LINKED ? SAMSUNG_CASE_PATH : undefined,
    logos: [
      {
        name: "Samsung Solve for Tomorrow",
        src: "/assets/logos/samsung-solve-for-tomorrow.svg",
        width: 58,
        height: 24,
      },
    ],
  },
];

export const SPEAKING_TITLE = "Where I've spoken and taught";
export const SPEAKING_DESCRIPTION =
  "A few highlights from many invitations, on stages and in classrooms, online and offline, where practice meets designers, builders, and founders.";

/** Posters in the strip under "Where I've spoken and taught", in the order shown (landscape, portrait and
 *  square alternate). Files are `public/assets/speaking/<slug>-256|512.avif|webp`; `width` is at the 256px
 *  height every poster is shown at, so nothing is cropped. `title`, `by` and `when` are what the poster
 *  prints (they feed the alt text, the JSON-LD list and llms.txt). */
export const POSTER_HEIGHT = 256;
/** A caption is an emoji and parts in order: plain text, a link (favicon plus text, a real link in the
 *  DOM) or a logo image. It shows on a Liquid Glass card that follows the cursor over the poster. */
export type CaptionPart =
  | string
  | { link: string; href: string; icon: string }
  | { logo: string; alt: string; width: number; height: number };
export type Poster = {
  slug: string;
  width: number;
  title: string;
  by: string;
  when?: string;
  alt: string;
  caption: { emoji: string; parts: CaptionPart[] };
  /** One uppercase line under the caption, as the owner wrote it. */
  meta: string;
};

/** The caption as plain text (JSON-LD, llms.txt). */
export const captionText = ({ caption }: Poster) =>
  caption.parts
    .map((part) => (typeof part === "string" ? part : "link" in part ? part.link : part.alt))
    .join("");

export const speaking: Poster[] = [
  {
    slug: "fusecon-insight-sessions",
    width: 455,
    title: "How to Optimize AI to Support Product Design",
    by: "FuseCon Insight Sessions, Indonesia Design Research",
    when: "16 September 2026",
    alt: "Poster: How to Optimize AI to Support Product Design, a FuseCon Insight Session by Indonesia Design Research, online, 16 September 2026.",
    caption: {
      emoji: "🌏",
      parts: [
        "First time speaking at an Asia-level event: AI for product design, with speed mentoring built in.",
      ],
    },
    meta: "FUSECON × INDONESIA DESIGN RESEARCH · SEP 2026 · ONLINE",
  },
  {
    slug: "underdogs-autonomous-blueprint",
    width: 205,
    title:
      "The Autonomous Blueprint: Architecting Design Systems via Claude Code, Agentic Skills, & Figma MCP",
    by: "underdogs class, with Arigatou Club, ADPList Bali and Build Club",
    when: "28 April 2026",
    alt: "Poster: underdogs class The Autonomous Blueprint, architecting design systems via Claude Code, agentic skills and Figma MCP, 28 April 2026.",
    caption: {
      emoji: "🧩",
      parts: ["Design systems, architected with Claude Code and Figma MCP."],
    },
    meta: "UNDERDOGS CLASS · APR 2026 · ONLINE",
  },
  {
    slug: "underdogs-orchestrating-ai",
    width: 256,
    title: "Orchestrating AI to Build Products Faster",
    by: "underdogs class, with Garuda Spark, ADPList Bali and Build Club",
    when: "21 April 2026",
    alt: "Poster: underdogs class Orchestrating AI to Build Products Faster, free virtual session, 21 April 2026.",
    caption: { emoji: "🤖", parts: ["Orchestrating AI to build products faster."] },
    meta: "UNDERDOGS CLASS · APR 2026 · ONLINE",
  },
  {
    slug: "telkom-ai-clinic",
    width: 192,
    title: "AI Clinic for Business: Mastering The Art of Prompting",
    by: "Danantara Indonesia, AI Connect, Telkom AI Center of Excellence, Telkom Indonesia",
    when: "28 February 2026",
    alt: "Poster: AI Clinic for Business, Mastering The Art of Prompting, at Telkom AI Center Bali, 28 February 2026.",
    caption: { emoji: "💼", parts: ["Prompting for business, at Telkom AI Center Bali."] },
    meta: "AI CLINIC FOR BUSINESS · FEB 2026 · BALI",
  },
  {
    slug: "stellar-art-of-prompting",
    width: 455,
    title: "The Art of Prompting: Build Fast and Accurate!",
    by: "Stellar, The Learning Club, ADPList Bali and Build Club",
    when: "27 September 2025",
    alt: "Poster: The Art of Prompting, Build Fast and Accurate, at Outpost Ubud Penestasan, Bali, 27 September 2025.",
    caption: { emoji: "✨", parts: ["The art of prompting, up close in Ubud."] },
    meta: "THE ART OF PROMPTING · SEP 2025 · UBUD",
  },
  {
    slug: "friends-of-figma-workshop",
    width: 205,
    title:
      "The 'Autonomous' Blueprint: Architecting Design System via Figma MCP, Agentic Skills, & Claude Code",
    by: "Friends of Figma Bali workshop",
    alt: "Poster: Friends of Figma Bali workshop The Autonomous Blueprint, architecting a design system via Figma MCP, agentic skills and Claude Code.",
    caption: { emoji: "🌴", parts: ["The same blueprint, built together in a Bali workshop."] },
    meta: "FRIENDS OF FIGMA BALI · WORKSHOP",
  },
  {
    slug: "build-club-bali",
    width: 256,
    title: "Build from Design to Code with AI",
    by: "Build Club x Primakara Developers, AI builder co-working and show n' tell, Bali",
    alt: "Poster: Build Club and Primakara Developers in Bali, Build from Design to Code with AI, an AI builder co-working and show and tell.",
    caption: {
      emoji: "🎓",
      parts: [
        "Design to code with AI, with a lecturer and the Vice Rector of Primakara University.",
      ],
    },
    meta: "BUILD CLUB × PRIMAKARA DEVELOPERS · BALI",
  },
  {
    slug: "adplist-fireside-chat",
    width: 455,
    title: "Designing for Real Impact: Startup Myths, Product Truths, and the Power of Mentorship",
    by: "ADPList Bali Chapter Community Launch, Fireside Chat",
    when: "21 June 2025",
    alt: "Poster: Fireside Chat at the ADPList Bali Chapter Community Launch, Designing for Real Impact, 21 June 2025.",
    caption: {
      emoji: "🔥",
      parts: [
        "Launching ADPList Bali, fireside with Felix Lee, Co-Founder of ",
        { link: "ADPList.org", href: "https://adplist.org", icon: "/assets/favicons/adplist.webp" },
      ],
    },
    meta: "ADPLIST BALI CHAPTER LAUNCH · JUN 2025",
  },
  {
    slug: "myedusolve-d4d",
    width: 205,
    title: "Meningkatkan Kemampuan Design Thinking dengan Framework D4D dari Intuit",
    by: "MyEduSolve free class",
    when: "10 June 2025",
    alt: "Poster: MyEduSolve free class on design thinking with Intuit's D4D framework (Meningkatkan Kemampuan Design Thinking dengan Framework D4D dari Intuit), 10 June 2025.",
    caption: {
      emoji: "💡",
      parts: [
        "Design thinking, through the ",
        { logo: "/assets/logos/intuit.svg", alt: "Intuit", width: 266, height: 84 },
        " D4D framework.",
      ],
    },
    meta: "MYEDUSOLVE · JUN 2025 · FREE CLASS",
  },
];
