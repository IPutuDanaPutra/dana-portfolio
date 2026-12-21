import type { Col, Glance, Pic, Stat } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the FinStar Mobile App page, from the owner's handoff (`FinStar-Mobile-App.zip`). The copy is
// final (verbatim, first person): change a string only when the owner says so. Pictures are baked by
// docs/tools/bake-project-images.py into public/assets/work/; the names say what each shows. The only numbers are the
// owner's (4.9 / 5, the highest score, Epic Comeback) and the team's secondary research (46%, 64% World Bank Findex 2014,
// 73% Aftech): add none, and do not state the team size or what stands behind "Epic Comeback". The Figma and FigJam links
// of the handoff are not on the page. The presentation video (the owner's file, 720p, 1.7 MB) came after the handoff. The research block is live HTML (the team's stickies, translated from Indonesian).

export const FINSTAR_PATH = `${WORK_PATH}/finstar-mobile-app`;

const N = "finstar-mobile-app";

/** The meta description (the lede is 219 characters; search results cut near 160). */
export const FINSTAR_DESCRIPTION =
  "I led the team behind FinStar, an e-wallet for paying, saving, investing and cash withdrawal, as Team Lead, UI/UX and Scrum Master. 2022.";

export type Tone = "yellow" | "blue" | "pink" | "green" | "red" | "orange";
export type Sticky = { text: string; tone: Tone };
export type Panel = { title: string; aside?: string; items: readonly Sticky[] };
export type Question = { title: string; feature: string; text: string; file: string; alt: string };
export type Tile = { title: string; text: string; file: string; alt: string };
export type Band = { title: string; text: string; items: readonly Tile[] };
export type Family = { name: string; steps: readonly string[] };

const COLOURS = {
  families: [
    {
      name: "Courage Red",
      steps: [
        "#FFDCDA",
        "#FFB0A8",
        "#FF8C86",
        "#FF6865",
        "#FF393C",
        "#FE1A26",
        "#C80C1B",
        "#9A0012",
        "#750A1B",
        "#5A0817",
      ],
    },
    {
      name: "Energic Orange",
      steps: [
        "#FFE8D7",
        "#FFCBAA",
        "#FFAA7C",
        "#FF8F5B",
        "#FF6C32",
        "#FF4B0F",
        "#C6330B",
        "#A71F01",
        "#751100",
        "#540A00",
      ],
    },
    {
      name: "Glorious Gold",
      steps: [
        "#FFF8D4",
        "#FFEEA7",
        "#FFE17E",
        "#FFD35A",
        "#FFBD22",
        "#FFAF10",
        "#CB850E",
        "#A86500",
        "#764401",
        "#603504",
      ],
    },
    {
      name: "Optimistic Yellow",
      steps: [
        "#FEFFDA",
        "#FFFFA7",
        "#FFFA7A",
        "#FFF451",
        "#FFEA25",
        "#FFDE0E",
        "#D3B000",
        "#A18200",
        "#735800",
        "#5C470D",
      ],
    },
    {
      name: "Harmony Lime",
      steps: [
        "#FAFFD6",
        "#F2FFA8",
        "#E7FF7D",
        "#D5F953",
        "#BCF020",
        "#A3E108",
        "#7DB10A",
        "#548100",
        "#3D5F06",
        "#284105",
      ],
    },
    {
      name: "Grow Green",
      steps: [
        "#EDFAE8",
        "#CCF7BE",
        "#A6F294",
        "#7CE668",
        "#55D940",
        "#41A631",
        "#2D7322",
        "#1E4D17",
        "#11360D",
        "#071B05",
      ],
    },
    {
      name: "Wisdom Cyan",
      steps: [
        "#A3FAEF",
        "#7AF8EB",
        "#50F0E6",
        "#27DAD4",
        "#06C4C4",
        "#099B9B",
        "#0C7171",
        "#0F5252",
        "#0F3D3E",
        "#112628",
      ],
    },
    {
      name: "Intelligence Blue",
      steps: [
        "#D6F1FD",
        "#A1DEFF",
        "#76CBFF",
        "#4EB5FF",
        "#279EFF",
        "#0788FF",
        "#0363CB",
        "#04489C",
        "#023379",
        "#032458",
      ],
    },
    {
      name: "Solid Blue",
      steps: [
        "#C8D7FA",
        "#9AB1F0",
        "#6C87E0",
        "#425DCA",
        "#2038B6",
        "#1D2F90",
        "#1A276A",
        "#18214D",
        "#14193A",
        "#121425",
      ],
    },
    {
      name: "Royal Purple",
      steps: [
        "#B295D2",
        "#926CC4",
        "#7347B5",
        "#5326A0",
        "#380C8E",
        "#2F0E72",
        "#271055",
        "#21113F",
        "#19102E",
        "#14111E",
      ],
    },
    {
      name: "Responsible Magenta",
      steps: [
        "#FFDAE9",
        "#FFB9D6",
        "#FF96C5",
        "#FF69B2",
        "#FF4AA8",
        "#EB1D8E",
        "#C50977",
        "#95065F",
        "#690145",
        "#520138",
      ],
    },
  ],
  neutral: [
    "#FFFFFF",
    "#F6F6F6",
    "#F5EFEF",
    "#EEEEEE",
    "#DCD8D8",
    "#C1BCBC",
    "#848181",
    "#615F5F",
    "#494747",
    "#302E2E",
    "#272727",
    "#171616",
    "#000000",
  ],
} as const;

const y = (text: string): Sticky => ({ text, tone: "yellow" });
const b = (text: string): Sticky => ({ text, tone: "blue" });
const p = (text: string): Sticky => ({ text, tone: "pink" });
const g = (text: string): Sticky => ({ text, tone: "green" });
const r = (text: string): Sticky => ({ text, tone: "red" });
const o = (text: string): Sticky => ({ text, tone: "orange" });

const chapter = (label: string, title: string, text: string, slug: string, caption: string) => ({
  label,
  title,
  text,
  pic: { file: `${N}-chapter-${slug}`, w: 1920, h: 1120, caption } satisfies Pic,
});

const tile = (file: string, title: string, text: string): Tile => ({
  title,
  text,
  file: `${N}-design-system-${file}`,
  alt: title,
});

export const FINSTAR = {
  eyebrow: "Binar Academy × Kampus Merdeka, Batch 2 · 2022",
  title: "FinStar Mobile App",
  lede: "FinStar is an e-wallet that brings paying, saving, investing and cash withdrawal into one app. I led the team behind it as Project Team Lead, leading UI/UX Design & Research and Product Management, and as its Scrum Master.",
  glance: [
    { label: "Role", value: "Team Lead, UI/UX, Scrum Master" },
    { label: "Year", value: "2022" },
    { label: "Program", value: "Binar Academy × Kampus Merdeka" },
    { label: "Platform", value: "Mobile app" },
  ] satisfies Glance,
  hero: {
    file: `${N}-hero-robot-hand-holding-iphone-with-the-finstar-splash-screen`,
    w: 2000,
    h: 1357,
    caption: "FinStar, from the splash screen to the wallet behind it.",
  } satisfies Pic,
  video: {
    title: "See it in motion",
    video: `${N}-presentation-video-720p.mp4`,
    poster: `${N}-presentation-video-poster-960.webp`,
    w: 1280,
    h: 720,
    label: "Presentation video of the FinStar app",
    caption: "The FinStar presentation video, 23 seconds.",
  },
  outcome: {
    title: "Outcome",
    lead: "The highest score in the assessment, and the title Epic Comeback.",
    text: [
      "At Binar Academy × Kampus Merdeka Batch 2, I was recognised as the participant with the most appreciation, and as the most revolutionary in my presentation. That opened the door to leading the project: first as Project Team Lead, over UI/UX Design & Research and Product Management, then as the UI/UX designer who led the research and design process and as the team’s Scrum Master. From that seat I led the team to the highest score in the assessment, 4.9 out of 5, and to the title Epic Comeback from the mentor team and the Binar Academy team.",
    ],
    stats: [
      { n: "4.9 / 5", text: "final score at Batch 2, 2022" },
      { n: "Highest", text: "score in the assessment" },
      { n: "Epic Comeback", text: "title from the mentor team and Binar Academy", long: true },
    ] satisfies Stat[],
  },
  hats: {
    title: "One person, three hats",
    text: [
      "A project like this rewards someone who can hold the whole picture. I used the three roles to give the team the same footing: shared research, shared parts, and a shared rhythm.",
    ],
    items: [
      {
        title: "Research lead",
        text: "I ran the Design Thinking process and the ten methods inside it, so every feature began as a question about a real user.",
      },
      {
        title: "Design lead",
        text: "I led the interface and built the design system with Atomic Design, so every screen is made from the same parts.",
      },
      {
        title: "Scrum Master",
        text: "I kept design, research and product management moving as one, down to writing the PRD.",
      },
    ] satisfies Col[],
  },
  research: {
    title: "From a question to a decision",
    text: [
      "The research ran on FigJam in two phases. Phase 01 moved from a question to a decision, and it was allowed to loop back: the pain points could send us to the first questions again, and so could the competitive analysis. Phase 02 turned the decision into a user flow and an information architecture.",
    ],
    thread: {
      label: "The research, step by step",
      steps: [
        "How Might We & Solution Ideas",
        "Pain Points",
        "Interim features",
        "Empathy Map",
        "User Persona",
        "Competitive Analysis",
        "Final features",
        "SWOT Analysis",
        "Eisenhower Matrix",
        "Business Model Canvas",
        "Customer Journey Map",
      ],
      phase2: { label: "Phase 02", title: "User Flow and Information Architecture" },
      caption:
        "Eleven steps in Phase 01, then Phase 02. Phase 01 could loop back to the first questions.",
    },
    walk: [
      "How Might We turned the pain points into six questions. The Empathy Map and the User Persona gave those questions a face, and the Competitive Analysis of DANA and GoPay, with the SWOT Analysis, showed open ground: few e-wallet start-ups let people withdraw cash at an ATM. The Eisenhower Matrix sorted the features by urgency and importance, the Business Model Canvas named the partners (Bank Indonesia and OJK, Bibit, TokoCrypto, Pluang and Blibli), and the Customer Journey Map showed where the experience would confuse people.",
    ],
    empathy: {
      label: "FigJam · Empathy map",
      title: "What a new fintech user is trying to do, wonders and feels",
      text: "Built from the secondary research and the pain points, so the whole team shares one picture of this user. A selection of the stickies.",
      panels: [
        {
          title: "Job to be done",
          aside: "the goal",
          items: [
            y("Pay for online shopping"),
            y("Save money"),
            y("Pay for food and drinks at a café or restaurant"),
            y("Make a donation"),
            y("Transfer money between banks"),
            y("Pay bills"),
            y("Keep track of transactions"),
          ],
        },
        {
          title: "What do they think?",
          items: [
            b("Is this app safe to use?"),
            b("Why is it so hard to log in?"),
            b("Why are the features hidden?"),
            b("Is there an admin fee for sending between banks?"),
            b("Is there a history of income and spending in the app?"),
            b("Can this app be used to save?"),
          ],
        },
        {
          title: "What do they do and feel?",
          items: [
            b("Refreshes the app page"),
            b("Compares admin fees with other fintech apps"),
            b("Looks for a tutorial on how to use the app"),
            b("Asks close friends about the app"),
            p("Confused by screens that are hard to follow"),
            p("Overwhelmed by too many features"),
            p("Annoyed when the app keeps force-closing"),
            p("Calm when there is no admin fee"),
          ],
        },
      ] satisfies Panel[],
    },
    persona: {
      label: "The persona",
      name: "Jason Hadiningrat, 25",
      who: "Private-sector employee in Jakarta, earning Rp 5 to 15 million a month",
      quote:
        "“I am very interested in the world of finance, especially in the digital age, because it makes things easier for us.”",
      wants: {
        title: "What he wants",
        items: ["Financial freedom", "Learn to save", "Invest while young"],
      },
      blocks: {
        title: "What gets in his way",
        items: ["Hard to track cash flow", "Hard to save and split goals", "Admin fees too high"],
      },
    },
    compare: {
      label: "FigJam · Competitive analysis",
      title: "DANA and GoPay, side by side",
      text: "Built from company research, as a point of comparison. Between the two: hidden features, small limits and slow support.",
      a: "GoPay",
      b: "DANA",
      groups: [
        {
          title: "Products and services",
          rows: [
            [
              y("GoPay Diary, money-back guarantee, promos, request balance, Paylater"),
              y(
                "Twelve service groups: Daily, Transfer, Bills, Entertainment, Finance, Top up, Insurance, Charity, Transport, Shopping, Health and Others",
              ),
            ],
          ],
        },
        {
          title: "Marketing strategy",
          rows: [
            [y("Grow inside the GoTo ecosystem"), y("Promotions to keep people transacting")],
            [
              y("Keep innovating products and services"),
              y("Cashback programmes, such as 50% at JFK 2019"),
            ],
            [
              y("A 20% cashback promo on GoPay transactions"),
              y(
                "Partnerships from food to donation platforms, such as Happy Fresh, Lazada and Kitabisa",
              ),
            ],
          ],
        },
        {
          title: "Strengths",
          rows: [
            [
              g("Pays for Gojek services and daily bills"),
              g("Money-back guarantee with Dana Protection"),
            ],
            [g("Low transaction fees"), g("Cashback of up to 50% at Ramayana and Robinson")],
            [g("Transfers to banks"), g("Links to savings accounts and credit cards")],
            [g("Cash withdrawal, for BCA customers only"), g("Buy and sell gold in the app")],
          ],
        },
        {
          title: "Weaknesses",
          rows: [
            [r("Customer service is slow to respond"), r("Too many hidden features")],
            [r("Small balance limit, not yet upgraded"), r("Reports are screenshots of the page")],
            [
              r("Burns investor money on promos"),
              r("Paylater does not appear, or is withdrawn again"),
            ],
            [
              r("Bundled with the Gojek app, not standalone"),
              r("Limit of Rp 10 million, and a daily top-up limit of Rp 1.5 to 3 million"),
            ],
          ],
        },
      ],
    },
    swot: {
      label: "FigJam · SWOT analysis",
      title: "FinStar’s own position",
      text: "Built from the questions, the final features and the pain points, to give the team the full picture before making business decisions.",
      panels: [
        {
          title: "Strengths",
          items: [
            g("Digital cash withdrawal at partner banks’ ATMs"),
            g("Alerts when spending passes the limit the user sets"),
            g("Sub-Wallet to map more financial goals"),
            g("Buy and sell assets, crypto and stocks"),
          ],
        },
        {
          title: "Weaknesses",
          items: [
            r("Only shows a warning, and cannot control what users spend"),
            r("A new company will likely have many gaps"),
          ],
        },
        {
          title: "Opportunities",
          items: [
            b("Few e-wallet start-ups let people withdraw cash at an ATM"),
            b("Indonesians are moving toward digital"),
            b("Crypto is trending and draws more users"),
            b("Could become one of the most-used fintech apps"),
          ],
        },
        {
          title: "Threats",
          items: [
            o("Similar fintech apps that are more complete than FinStar"),
            o("Too little promotion would hold the business back"),
            o("The risk of cyber crime"),
            o("A rise in interest rates could make people keep less in wallets"),
          ],
        },
      ] satisfies Panel[],
    },
    stickiesNote: "Stickies from the team’s FigJam board, translated from Indonesian.",
    stats: [
      { n: "46%", text: "of Indonesian consumers distrust digital services, fintech included" },
      {
        n: "64%",
        text: "of Indonesian adults had no formal account in 2014, per the World Bank Findex",
      },
      { n: "73%", text: "of fintech users are aged 25 to 35, per Aftech" },
    ] satisfies Stat[],
    statsNote: "From the team’s secondary research.",
  },
  features: {
    title: "Six questions, six features",
    text: [
      "The research left six questions on the table. Each one became a feature, and each feature has the screen it lives on.",
    ],
    label: "Question",
    items: [
      {
        title: "How can we withdraw cash without an ATM card?",
        feature: "Tarik Tunai Digital",
        text: "Find the nearest ATM on a map, scan its QR code or enter a six-digit code, set the amount and confirm with a PIN.",
        file: `${N}-feature-1-tarik-tunai-digital`,
        alt: "Tarik Tunai Digital screen",
      },
      {
        title: "How can users see their balance and track their cash flow?",
        feature: "Laporan Keuangan",
        text: "Weekly, monthly and yearly charts of what came in and what went out, sent by email every month.",
        file: `${N}-feature-2-laporan-keuangan`,
        alt: "Laporan Keuangan screen",
      },
      {
        title: "How can a small balance that can't be spent still be useful?",
        feature: "FinSwap",
        text: "Swap what is left, from as little as Rp 100, into low-risk assets through partners such as Bibit and Pluang.",
        file: `${N}-feature-3-finswap`,
        alt: "FinSwap screen",
      },
      {
        title: "How can users know when spending passes their budget?",
        feature: "Notifikasi",
        text: "Set a monthly limit. FinStar speaks up when it is passed, and resets by itself at the end of the month.",
        file: `${N}-feature-4-notifikasi`,
        alt: "Notifikasi screen",
      },
      {
        title: "How can users set money aside for different needs without another app?",
        feature: "Sub-Wallet",
        text: "Give every goal a title, a target and a timeline, saved by hand or automatically, up to ten at a time.",
        file: `${N}-feature-5-sub-wallet`,
        alt: "Sub-Wallet screen",
      },
      {
        title: "How can users buy and sell investment assets from an e-wallet?",
        feature: "FinVest",
        text: "Crypto and stocks through the partners TokoCrypto and Pluang, with a clear note that these assets are high-risk.",
        file: `${N}-feature-6-finvest`,
        alt: "FinVest screen",
      },
    ] satisfies Question[],
  },
  app: {
    title: "The app, chapter by chapter",
    text: [
      "Five moments from the app. Each one starts with something a user would worry about, and shows how the design answers it.",
    ],
    chapters: [
      chapter(
        "Chapter 1",
        "Open the app, and know where you stand",
        "A new wallet asks people to trust it with their money, and to find their way around quickly. The home puts the balance first, with the four things people do most right under it. Everything else sits one tap away on Selengkapnya, sorted into bills, other transactions and investments. A new user is welcomed with a gift of vouchers.",
        "1-welcome-gift-home-and-all-services",
        "A welcome gift, the home, and the Selengkapnya page that sorts every service.",
      ),
      chapter(
        "Chapter 2",
        "Pay anything from one place",
        "Paying should not mean hopping between apps. Transfer offers three routes: to a bank, to another FinStar user, or to another e-wallet. Bills for electricity, water, internet and mobile credit live in the same place, and a calendar sets the day a reminder arrives.",
        "2-transfer-and-bill-reminder",
        "Three ways to transfer, and a bill with its reminder.",
      ),
      chapter(
        "Chapter 3",
        "Cash, without a card",
        "The ATM used to be the one place a wallet could not help. Digital cash withdrawal finds the nearest ATM, scans the QR code on its screen, and ends with a receipt that says where the cash came out.",
        "3-nearest-atm-qr-scan-and-receipt",
        "The nearest ATMs, scanning the ATM’s QR code, and the receipt.",
      ),
      chapter(
        "Chapter 4",
        "Small money, given a job",
        "Small balances tend to sit idle. A Sub-Wallet gives every goal its own place, with a purpose, a target, a timeline and an icon of its own. FinSwap turns what is left over into investments, from as little as Rp 100, and keeps a portfolio of what was swapped.",
        "4-sub-wallet-and-finswap-portfolio",
        "The first and fourth steps of a Sub-Wallet, and the FinSwap portfolio.",
      ),
      chapter(
        "Chapter 5",
        "Know before you overspend",
        "A number only helps when it arrives in time. The financial report charts the week’s income and spending. A monthly limit lets FinStar speak up the moment the balance goes past it, even on the lock screen.",
        "5-weekly-report-spending-limit-and-lock-screen-alert",
        "The weekly report, setting a spending limit, and the alert on the lock screen.",
      ),
    ],
  },
  system: {
    title: "A design system, built with Atomic Design",
    text: [
      "I led the design system from the first colour to the last component, using the Atomic Design process. Parts are drawn once, as atoms, and grow into molecules, organisms and pages, so the whole app stays consistent and quick to extend. The result was one of the projects with the best and most consistent interfaces, supported by the mentor team at the time. What follows is taken straight from the design system file.",
    ],
    foundations: {
      title: "Foundations",
      text: "A colour model built on HSB: eleven hues of ten steps each, 110 base colours, and a neutral scale.",
      families: COLOURS.families as readonly Family[],
      neutral: { name: "Neutral scale, 13 steps", steps: COLOURS.neutral as readonly string[] },
    },
    bands: [
      {
        title: "Atoms",
        text: "The smallest parts: type, buttons and fields.",
        items: [
          tile(
            "atom-type-scale",
            "Type scale",
            "One ratio, 1.235, from a base of 14. Eleven sizes, from 6 to 50, keep the hierarchy predictable.",
          ),
          tile(
            "atom-buttons",
            "Buttons",
            "A navy pill for the next step, a quiet grey while it isn't available, and small green and red pills for buying and selling.",
          ),
          tile(
            "atom-input-fields",
            "Input fields",
            "Underlined fields with a label, an icon and a value, plus a boxed field for amounts and a dropdown.",
          ),
        ],
      },
      {
        title: "Molecules",
        text: "Atoms that work together as one unit.",
        items: [
          tile(
            "molecule-service-row",
            "Service row",
            "An illustration, a name, one line on what it does and an arrow. It is how every way to transfer is offered.",
          ),
          tile(
            "molecule-nominal-chips",
            "Nominal chips",
            "Amounts to tap instead of type, two to a row.",
          ),
          tile(
            "molecule-info-cards",
            "Info cards",
            "Small cards that carry one fact: an active alert, a Sub-Wallet goal, a service area.",
          ),
        ],
      },
      {
        title: "Organisms",
        text: "Molecules that make a complete part of a screen.",
        items: [
          tile(
            "organism-balance-card",
            "Balance card",
            "The balance on a gradient card, with what came in and what went out. Its empty state reads Rp 0.",
          ),
          tile(
            "organism-voucher-cards",
            "Voucher cards",
            "Gift balances for TokoCrypto and Pluang, each with its own colour and validity dates.",
          ),
          tile(
            "organism-pop-up-with-illustration",
            "Pop-up with illustration",
            "Used to ask, warn and guide: turn on notifications, or open a partner app to buy.",
          ),
          tile(
            "organism-transaction-receipt",
            "Transaction receipt",
            "Every payment ends the same way: a check, the total, the details and one button.",
          ),
          tile("organism-tab-bar", "Tab bar", "Five tabs, and one blue active state for each."),
          tile("organism-calendar", "Calendar", "Chooses the day a bill reminder should arrive."),
        ],
      },
      {
        title: "Pages",
        text: "The parts, put together.",
        items: [
          tile(
            "page-home",
            "Home",
            "The balance, four quick actions and a points banner, all above the fold.",
          ),
          tile("page-nearest-atm", "Nearest ATM", "A map, and a sheet that lists what is closest."),
          tile("page-sub-wallet", "Sub-Wallet", "Step one of four. One question to a step."),
        ],
      },
    ] satisfies Band[],
  },
  behind: {
    title: "Behind the screens",
    text: [
      "As Scrum Master, I kept the whole process moving, on the design and research side and on the product management side, down to the PRD. The result is one team working from the same questions, the same parts and the same plan, which is what a 4.9 out of 5 is made of.",
    ],
  },
} as const;
