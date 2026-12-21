import { WORK_PATH } from "./work";

// The copy and pictures of the Farmacare project pages, from the owner's handoff of 2026-12-17. The copy is final
// (verbatim, first person, short sentences): change a string only when the owner says so. Pictures are baked by
// docs/tools/bake-project-images.py: public ones in public/assets/work/, the ones of the password-protected page in
// private/work/ (sent by app/work/farmacare-design-system/open/img/[file]/route.ts to visitors with the cookie).

export const OCR_PATH = `${WORK_PATH}/farmacare-ocr`;
export const DS_PATH = `${WORK_PATH}/farmacare-design-system`;
export const DS_OPEN_PATH = `${DS_PATH}/open`;
export const DS_FRAMEWORK_PATH = `${DS_PATH}/framework`;

/** The three screenshots of real people's messages (names, photos, headlines). The owner confirmed on 2026-12-17
 *  that all of them agreed, so they show; set this false to hide them again. */
export const SHOW_TESTIMONIALS = true;

export type Pic = {
  /** Baked file name, without the width and the extension. */
  file: string;
  /** The export's own size, for the aspect ratio. */
  w: number;
  h: number;
  /** The caption under the figure; it is also its alt text and its caption in the image viewer. */
  caption?: string;
  /** For a figure without caption: what it shows. */
  alt?: string;
  /** In private/work/ instead of public/assets/work/. */
  locked?: boolean;
};
/** `long`: the figure is a phrase, set smaller so it fits its column. */
export type Stat = { n: string; text: string; long?: boolean };
/** `href`: the line is a link to an article elsewhere. */
export type Row = { when: string; text: string; href?: string };
export type Col = { title: string; text: string };
/** A gallery stage: the baked picture, a title and one sentence (`alt` is the picture's description). */
export type Tile = { title: string; text: string; file: string; alt: string };
/** A band of the design-system card: its title and one line, then its tiles. */
export type TileBand = { title: string; text: string; items: readonly Tile[] };
/** `span`: the value is long, so it takes two columns of the at-a-glance row. */
export type Glance = { label: string; value: string; span?: boolean }[];

export const OCR = {
  eyebrow: "Farmacare · Lead Product Designer",
  title: "Farmacare OCR",
  lede: "A photo of a supplier invoice becomes a draft the owner can check line by line. Entering an invoice now takes about half the time.",
  glance: [
    { label: "Role", value: "Lead Product Designer" },
    { label: "Scope", value: "Interaction design, V1 to V3" },
    { label: "Team", value: "PM, tech lead, developers, QA" },
    { label: "Platform", value: "Web, tablet, mobile web" },
  ] satisfies Glance,
  hero: {
    file: "farmacare-ocr-hero-invoice-photo-to-reviewable-draft",
    w: 2880,
    h: 1620,
    alt: "The invoice draft with its two steps: 1, choose the method, and 2, match to the catalog.",
  } satisfies Pic,
  result: {
    title: "The result",
    lead: "Entering an invoice takes about half the time. In the quickest cases, 73% less.",
    stats: [
      { n: "73%", text: "Less time in the quickest cases: 6.3 to 1.7 minutes." },
      { n: "59%", text: "Less time at the 75th percentile: 26.5 to 10.8 minutes." },
      { n: "49%", text: "Less time at the median: 11.7 to 6.0 minutes, twice as fast." },
    ] satisfies Stat[],
    chart: {
      file: "farmacare-ocr-minutes-per-invoice-with-and-without-ai",
      w: 2880,
      h: 1620,
      caption:
        "Minutes to enter one invoice, with and without Farmacare AI. Internal test of 62 invoices with 10 to 15 items.",
    } satisfies Pic,
  },
  read: {
    title: "How I read it",
    text: [
      "Most conversions took 3 to 10 minutes. Few took 10 to 20. It is one internal test, so I read it as direction and not as a guarantee.",
    ],
  },
  context: {
    title: "Context",
    text: [
      "Pharmacies buy stock from distributors, known as PBF. Every purchase comes with an invoice. Someone has to enter it line by line before the stock is usable.",
      "For months, customers asked us to automate it.",
    ],
  },
  problem: {
    title: "Problem",
    text: [
      "Entering an invoice by hand was slow. In a survey of 80 pharmacy owners, 87% called invoice entry important or very important. 70% said invoices over 20 items take more than 10 minutes.",
      "Speed alone would not be enough. Manual entry causes typos and wrong prices, quantities and pack sizes, so the owner must be able to check the result. 70% also did not want to pay extra.",
      "So the design had to be fast, keep the owner in control and make the cost clear.",
    ],
  },
  approach: {
    title: "Approach",
    text: [
      "One principle shaped every screen: AI fills in, humans decide.",
      "I designed the flow in three rounds over about two weeks. Version 1 set the interaction. Version 2 added the result, the free trial and the upload. Version 3 refined the details, added the scan animation and made it responsive.",
    ],
    flow: {
      file: "farmacare-ocr-five-step-flow",
      w: 2880,
      h: 1080,
      caption: "Five steps, from choosing a method to matching the catalog.",
    } satisfies Pic,
    timeline: {
      file: "farmacare-ocr-design-timeline",
      w: 2880,
      h: 840,
      alt: "Timeline: a survey of 80 pharmacy owners on 9 to 10 Sep, version 1 on 11 to 12 Sep, version 2 on 12 to 16 Sep, version 3 on 16 to 22 Sep, build and QA from 22 Sep to 1 Oct, then the release.",
    } satisfies Pic,
  },
  decisionsTitle: "Key decisions",
  decisions: [
    {
      title: "AI proposes, the owner decides",
      text: "Each line of the draft sits next to the catalog item it matches. Every line has a choice to confirm or edit it. The owner stays in control of what is recorded.",
      pic: {
        file: "farmacare-ocr-decision-ai-proposes-owner-decides",
        w: 2400,
        h: 1800,
        alt: "The AI reads each line of the draft, and the owner decides: Sesuai to confirm or Ubah to edit.",
      },
    },
    {
      title: "A failure always has an exit",
      text: "When an item is not found, the draft does not stop. A warning marks the line. The owner matches it to the catalog or creates a new item. The match is remembered per supplier and product name.",
      pic: {
        file: "farmacare-ocr-decision-failure-has-an-exit",
        w: 2400,
        h: 1800,
        alt: "An item that is not found in the catalog is marked on its line. The owner matches it, or creates it.",
      },
    },
    {
      title: "The cost is visible before the start",
      text: "The owner chooses AI or manual entry, with the remaining quota in view. When the quota is too low, a pop-up leads to the feature store. A free trial lets them try it first.",
      pic: {
        file: "farmacare-ocr-decision-cost-visible-before-start",
        w: 2400,
        h: 1800,
        alt: "Before the start the quota is in view. If it runs out, a pop-up leads to the feature store.",
      },
    },
  ] satisfies (Col & { pic: Pic })[],
  screens: {
    title: "On every screen size",
    text: [
      "Tablet and mobile web follow the same review pattern. The attachment stays viewable while the owner reviews. The invoice detail carries a label that says it was recorded with Farmacare AI.",
    ],
    pic: {
      file: "farmacare-ocr-tablet-and-mobile-review",
      w: 2880,
      h: 1620,
      alt: "Three phones with the same review pattern: the scan in progress, the invoice detail with its Farmacare AI label, and the lines to confirm or edit.",
    } satisfies Pic,
  },
} as const;

export const DS_LOCKED = {
  eyebrow: "Farmacare · Design System Architect · 1 min read",
  title: "Farmacare Autonomous Design System",
  lede: "A design system that builds. Anyone at Farmacare can go from a customer conversation to an on-brand prototype.",
  glance: [
    { label: "Role", value: "Design System Architect" },
    { label: "Since", value: "Sep 2024" },
    { label: "Built with", value: "Figma, Claude Code, React" },
    { label: "Access", value: "Team only" },
  ] satisfies Glance,
  hero: {
    file: "farmacare-design-system-locked-components-preview",
    w: 2880,
    h: 1620,
    alt: "A blurred preview of the design system, with a card on top that says Team access only.",
  } satisfies Pic,
  result: {
    title: "The result",
    lead: "The design system stopped being a document. It became a teammate that builds.",
    stats: [
      { n: "99.7%", text: "Match to a real screen, from a screenshot or a Figma frame." },
      { n: "244", text: "Components in the Figma library, 63 linked to production code." },
      { n: "177", text: "Icons, each with its code name." },
    ] satisfies Stat[],
  },
  why: {
    title: "Why it matters",
    text: [
      "A designer used to be the ceiling for every idea. Now a teammate in Business Development can describe a customer request in plain words and get an on-brand prototype. They test it with the customer. Product development receives a backlog item with proof attached.",
      "From a text brief alone, the skill lifts the match to a real screen from 39% to 73%. Words are how most ideas start.",
    ],
    pic: {
      file: "farmacare-design-system-at-a-glance",
      w: 2880,
      h: 1620,
      alt: "What is inside the system: seven colour palettes, 244 components, 177 icons, 63 components linked to code, 72 documented pages, three token layers, 4.5:1 text contrast and seven agent modes.",
    } satisfies Pic,
  },
  deeper: {
    title: "Go deeper",
    sub: "The live system is shared with a password. How it was built is open to everyone.",
    bridge: "No password? Read the story behind it.",
  },
  framework: {
    title: "From style guide to AI teammate",
    text: "The framework behind it: five layers, the proof and the impact. About 8 minutes.",
  },
} as const;

const trio = (cols: Col[]) => cols;
const fig = (file: string, w: number, h: number, extra: Partial<Pic> = {}): Pic => ({
  file,
  w,
  h,
  ...extra,
});

/** Shared by the open page and the framework page. */
export const SHARED = {
  problems: trio([
    {
      title: "Consistency",
      text: "Teams move fast. They need one source of truth for the interface.",
    },
    {
      title: "Knowledge",
      text: "Components exist. When and how to use them lives in people’s heads.",
    },
    { title: "Execution", text: "AI can build a UI in minutes. Without context, it guesses." },
  ]),
  impactLead: "Anyone can design now. Research moves faster. Ideas reach customers sooner.",
  impactCaption: "Who builds, before and now, and what it adds up to.",
  beforeAfter:
    "Before: every idea waits for a designer. After: every idea runs through the system.",
  matchNote: "One screen, one experiment: I read it as direction, not as a guarantee.",
  testimonialsTitle: "What people said",
  testimonialsSub: "In the words of the people who attended.",
  readNext: { title: "Read next", sub: "More selected work." },
};

export const DS_OPEN = {
  eyebrow: "Farmacare · Design System Architect",
  title: "Farmacare Design System",
  lede: "Built from scratch since September 2024. Foundations, components, code and an AI skill, kept in step, and used by people who are not designers.",
  glance: [
    { label: "Role", value: "Design System Architect" },
    { label: "Since", value: "Sep 2024" },
    { label: "Version", value: "0.5.0" },
    { label: "Status", value: "Live" },
  ] satisfies Glance,
  result: {
    title: "The result",
    lead: "One system, kept in step across Figma, Storybook and production.",
    stats: [
      { n: "99.7%", text: "Match to a real screen, from a screenshot or a Figma frame." },
      { n: "244", text: "Components in the Figma library, version 0.5.0." },
      { n: "177", text: "Icons, each with its code name." },
      { n: "63", text: "Components linked to production code with Code Connect." },
      { n: "1,017", text: "Stories in Storybook, across 215 titles." },
      { n: "72", text: "Documented pages, from foundations to guidelines." },
    ] satisfies Stat[],
  },
  built: {
    title: "How it was built",
    rows: [
      {
        when: "Sep 2024",
        text: "I start turning a style guide into a system. Sprint tickets set the foundations and the first components.",
      },
      {
        when: "Late 2024",
        text: "Module templates for the busiest pages, starting with Kasir. A design audit begins.",
      },
      {
        when: "2025",
        text: "Component and accessibility updates: a clearer disabled state for older users, fixes to Upload, custom radio, checkbox and option inputs.",
      },
      {
        when: "Mar–Apr 2026",
        text: "First release, 0.2.5 to 0.4.0, with 51 components and a playground.",
      },
      {
        when: "Early to mid 2026",
        text: "The AI training loop: generate, correct, update the skill. Repeat.",
      },
      {
        when: "Aug 2026",
        text: "A private package, 0.4.1, a redesigned docs site and password access.",
      },
      {
        when: "Sep 2026",
        text: "An AI-readiness audit of 51 components, and a test of generative UI libraries.",
      },
      {
        when: "Oct 2026",
        text: "Version 0.5.0: 11 new components and 177 icons. Storybook, Figma and code aligned. Code Connect links 63 components.",
      },
      {
        when: "Nov 2026",
        text: "A UX-writing audit of about 1,250 UI strings, and a public changelog page.",
      },
      {
        when: "Dec 2026",
        text: "The Storybook map updated, the skill audited, and the first frames of the Kasir flow replicated 1:1 in Figma.",
      },
    ] satisfies Row[],
    timeline: fig("farmacare-design-system-timeline-build-document-activate", 2880, 840, {
      caption: "Build in 2024. Document in 2025. Activate in 2026.",
      locked: true,
    }),
  },
  context: {
    title: "Context and problem",
    text: [
      "Farmacare builds software for pharmacies and pharmacy distributors in Indonesia. Business Development, product managers, researchers, engineers and designers all need to see ideas early. A style guide could not keep up with that.",
    ],
  },
  foundations: {
    title: "Foundations",
    text: [
      "Seven palettes with six steps each. Rubik for the interface, Nunito Sans for body text and Courier Prime for code. A 4pt grid, four radii and three levels of elevation. Motion at 150, 200 and 300 ms.",
    ],
    pic: fig("farmacare-design-system-foundations-colour-type-space-shape", 2880, 1620, {
      alt: "Foundations: seven colour palettes with six steps each, three typefaces, a 4pt spacing scale, four radii and three levels of elevation.",
      locked: true,
    }),
  },
  tokens: {
    title: "Tokens",
    text: [
      "Every value is a token, in three layers. Brand holds the raw values. Alias gives them roles. Mapped says where a role is used. Change a value once and it moves everywhere.",
    ],
    pic: fig("farmacare-design-system-three-token-layers", 2880, 900, {
      alt: "Three token layers: Brand, the raw values, such as teal-400. Alias, the roles, such as color-primary. Mapped, where it is used, such as button-primary-bg.",
      locked: true,
    }),
  },
  components: {
    title: "Components",
    text: [
      "38 atoms and 24 components, from buttons and inputs to alerts and table rows. Each has states, usage guidance and accessibility notes. Module templates cover the busiest flows, from B2B Payment to Medical Records.",
    ],
    pic: fig("farmacare-design-system-components-atoms-and-icons", 2880, 1620, {
      alt: "38 atoms, 24 components and 177 icons, with a sample of the components: button, chip, badge, colour, input text, typography, alert, price, selection, skeleton, design token and table row.",
      locked: true,
    }),
  },
  access: {
    title: "Accessibility and content",
    text: [
      "Text contrast is 4.5:1 and interface elements 3:1. Touch targets are at least 40px. Meaning never depends on colour alone. The rules are built into the components, so teams do not have to remember them.",
      "Content follows Farmacare’s Bahasa Indonesia writing rules, in sentence case. A UX-writing audit in November 2026 covered about 1,250 strings and found 20 items of copy debt.",
    ],
  },
  docs: {
    title: "Documentation and code",
    text: [
      "A docs site holds 72 pages. Storybook shows each component in code, with 215 titles and 1,017 stories. A private package ships the React components the product uses. Figma Code Connect links 63 components to their code.",
    ],
    pic: fig("farmacare-design-system-figma-storybook-production", 2880, 1230, {
      alt: "Figma, Storybook and production are one system, kept in step: 244 components in Figma, living documentation in Storybook, real React components in production. 63 components are linked to their code with Figma Code Connect.",
      locked: true,
    }),
  },
  skill: {
    title: "The AI skill",
    text: [
      "One skill, /farmacare-design, gives AI the rules, the memory and a quality bar. It has seven modes, from a 1:1 prototype to a design review.",
    ],
    arch: fig("farmacare-design-system-skill-layers", 2880, 1380, {
      caption: "The skill is one command, with seven ways of working.",
      locked: true,
    }),
    modes: fig("farmacare-design-system-skill-seven-modes", 2880, 1080, {
      alt: "The /farmacare-design command and its seven modes: 1:1 prototype, interface concept, static HTML prototype, Figma library work, design review, design screens in Figma and replicate live screens.",
      locked: true,
    }),
  },
  who: {
    title: "Who builds with it",
    text: [
      "A teammate in Business Development talks with a customer and hears a feature request. Instead of writing a brief and waiting for a mockup, they build a prototype themselves, from the system’s own components.",
      "The customer reacts to something real. The request is validated. It then enters product development as a backlog item with evidence attached.",
    ],
    flow: fig("farmacare-design-system-from-conversation-to-backlog", 2880, 1050, {
      alt: "From conversation to backlog in five steps: talk with the customer, prototype with AI, on-brand and ready to show, test and validate, and a backlog item with evidence. A loop goes back to iterate with the customer.",
      locked: true,
    }),
    beforeAfter: fig("farmacare-design-system-before-and-after", 2880, 1620, {
      caption: SHARED.beforeAfter,
      locked: true,
    }),
  },
  proof: {
    title: "Proof",
    text: [
      "In one internal test, 12 independent agents rebuilt the same screen. From a screenshot or a Figma frame, the match reached 99.7% to 100%. From text alone, the skill lifted it from 39% to 73% in React, and from 10% to 37% in plain HTML. The output used no hard-coded hex values and no !important.",
      SHARED.matchNote,
    ],
    pic: fig("farmacare-design-system-match-to-real-screen", 2880, 1620, {
      caption:
        "Structural match to the real screen, in percent. One screen, 12 independent agents, round 1.",
      locked: true,
    }),
  },
  audit: {
    title: "The audit",
    text: [
      "In September 2026 I audited 51 components against production code. 32 were accurate and complete. 18 were incomplete. One was inaccurate. The audit led to 19 usage-guide fixes and surfaced six component bugs or ambiguities. In October I aligned Storybook, Figma and code with a 150-row map, and 27 items were marked to confirm.",
    ],
    pic: fig("farmacare-design-system-audit-51-components", 2400, 1800, {
      alt: "51 components checked against code: 32 accurate and complete, 18 incomplete, 1 inaccurate. 19 usage guides went into fixes. 6 component bugs or ambiguities surfaced, each checked for impact before production code was touched.",
      locked: true,
    }),
  },
  impact: {
    title: "Impact",
    lead: SHARED.impactLead,
    pic: fig("farmacare-design-system-who-builds-before-and-now", 2880, 1680, {
      caption: SHARED.impactCaption,
      locked: true,
    }),
    cols: trio([
      {
        title: "Product",
        text: "The interface stays consistent whoever builds it, person or AI, because both use the same components. Sprints are supported by the system and its module templates. The code audit found bugs nobody had seen.",
      },
      {
        title: "Organisation",
        text: "Brainstorms start on brand from the first output. Research and testing move faster. Non-designers can validate a customer request before it enters the backlog. Capacity is no longer limited by one designer’s hours.",
      },
      {
        title: "Industry",
        text: "The story reached the wider design community through talks, an article and a course. See below.",
      },
    ]),
  },
  shared: {
    title: "Speaking, writing and recognition",
    rows: [
      {
        when: "Oct 2026",
        text: "“Designing Prototype with AI”, a course at a state-owned bank’s corporate university.",
      },
      { when: "16 Sep 2026", text: "INSIGHT Sessions, Fusecon × Indonesia Design Research." },
      {
        when: "Jul 2026",
        text: "Article in Bootcamp by UX Collective: “How I turned a static design system into an AI teammate”.",
        href: "https://medium.com/design-bootcamp/how-i-turned-a-static-design-system-into-an-ai-teammate-a1e87feb43a9",
      },
      {
        when: "27 Jun 2026",
        text: "“The Autonomous Blueprint”, Figma Config Watch Party with Friends of Figma Bali. 120+ registrants.",
      },
      {
        when: "Jun–Jul 2026",
        text: "Two sessions with Underdogs Indonesia, with 400+ and 200+ registrants.",
      },
      { when: "Apr 2026", text: "The design system journey, shared inside Farmacare." },
    ] satisfies Row[],
  },
} as const;

export const FRAMEWORK = {
  eyebrow: "Framework · Design systems and AI · 8 min read",
  title: "From style guide to AI teammate",
  lede: "A framework for making a design system run itself, so anyone can turn an idea into an on-brand prototype.",
  glance: [
    { label: "Built with", value: "Figma, Figma MCP, Claude Code", span: true },
    { label: "Read time", value: "About 8 min" },
  ] satisfies Glance,
  hero: fig("design-system-framework-before-and-after", 2880, 1620, {
    caption: SHARED.beforeAfter,
  }),
  result: {
    title: "The result",
    lead: "Every idea used to wait for a designer. Now it runs through the system.",
    stats: [
      { n: "99.7%", text: "Match to a real screen from a screenshot or a Figma frame." },
      { n: "73%", text: "Match from a text brief with the skill, up from 39% without." },
      { n: "5", text: "Layers, from Figma to an agentic skill, feed one another." },
    ] satisfies Stat[],
  },
  problem: {
    title: "Problem",
    text: [
      "Most design systems document decisions. They do not carry them out. A designer still has to turn each rule into a screen, so every idea has a ceiling.",
    ],
    after:
      "So I changed the question. What if the system no longer needed a designer as its ceiling?",
  },
  approach: {
    title: "Approach",
    text: [
      "I connect five layers, so that one source of truth feeds everything. Figma holds the system. MCP lets AI read it. A coding agent turns it into code and documentation. A docs site and a package give AI and developers the real components. A skill carries the rules.",
    ],
    arch: fig("design-system-framework-five-layers-and-skill-modes", 2880, 1620, {
      caption: "One skill, with a clear set of modes, from a prototype to a design review.",
    }),
  },
  conversation: {
    title: "From conversation to prototype",
    text: [
      "A teammate hears a request. They describe it in plain words. The skill builds an on-brand prototype from the system’s own parts. They test it with the customer. Product development receives a backlog item with proof attached.",
    ],
    pic: fig("design-system-framework-conversation-to-prototype", 2880, 960, {
      alt: "From conversation to prototype: a request is heard, described in plain words, built by the skill, tested with the customer and handed to product development with proof.",
    }),
  },
  proof: {
    title: "Proof",
    text: [
      "In one internal test, 12 independent agents rebuilt the same screen. From a screenshot or a Figma frame, every setup matched at 99.7% or better, and the best reached 100%. The skill adds nothing there. From text alone, it lifted the match from 39% to 73% in React, and from 10% to 37% in plain HTML.",
      "The output used no hard-coded hex values and no !important. " + SHARED.matchNote,
    ],
    pic: fig("design-system-framework-match-to-real-screen", 2880, 1500, {
      caption:
        "Structural match to the real screen, in percent. One screen, 12 independent agents.",
    }),
  },
  impact: {
    title: "Impact",
    lead: SHARED.impactLead,
    pic: fig("design-system-framework-who-builds-before-and-now", 2880, 1680, {
      caption: SHARED.impactCaption,
    }),
    cols: trio([
      {
        title: "Product",
        text: "The interface stays consistent whoever builds it, person or AI, because both use the same components. An audit against production code finds gaps nobody had seen.",
      },
      {
        title: "Organisation",
        text: "Brainstorms start on brand from the first output. Research and testing move faster, because the prototype is no longer the bottleneck. Non-designers can validate a request before it enters the backlog.",
      },
      {
        title: "Industry",
        text: "The framework travels. I have shared it through talks, writing and teaching, so other teams can adapt it to their own system. See below.",
      },
    ]),
  },
  decisionsTitle: "Decisions and trade-offs",
  decisions: [
    {
      title: "Figma is the source of truth",
      text: "One place to change. Every other layer reads from it.",
      tradeoff: "The gap between Figma and code has to be tracked on purpose.",
    },
    {
      title: "The skill is the system’s memory",
      text: "AI is stateless and its context window is limited. The rules have to persist.",
      tradeoff: "The skill becomes a product that needs care.",
    },
    {
      title: "A design system is a product",
      text: "Once AI builds from the system, every gap shows up in the output. I audit the system against production code and fix the guidance, not only the components.",
      tradeoff: "Maintenance becomes continuous work.",
    },
    {
      title: "I did not adopt generative UI libraries",
      text: "I explored json-render and Jev. Composing per component produced layouts that did not feel natural.",
      tradeoff: "I gave up the promise of instant generated UI.",
    },
  ],
  learned: {
    title: "What I learned",
    rows: [
      {
        when: "01",
        text: "Design systems rarely fail because the components are wrong. They fail because the knowledge is locked in people’s heads.",
      },
      {
        when: "02",
        text: "Documentation makes a system understandable. A skill makes it runnable.",
      },
      { when: "03", text: "AI-ready starts with tidiness: consistent names, props and tokens." },
    ] satisfies Row[],
  },
  shared: { title: "Where I have shared it" },
  quote:
    "My job used to be making screens. Now it is making sure that whoever makes the screen, person or AI, gets it right.",
  applied: {
    title: "Applied in practice",
    text: "I built this framework into the Farmacare Design System.",
    button: "See it applied",
  },
} as const;

/** The three screenshots (shown while SHOW_TESTIMONIALS is true). Bake each with
 *  `python3 docs/tools/bake-project-images.py <folder> public/assets/work <stem>=<file>` (the page shows `<file>-full.webp`). */
export const TESTIMONIALS = [
  {
    file: "testimonial-the-autonomous-blueprint-instagram-story",
    w: 728,
    h: 1072,
    ratio: "4 / 5",
    who: "The Autonomous Blueprint",
    meta: "27 Jun 2026 · Figma Config Watch Party, Friends of Figma Bali · 120+ registrants · Instagram story",
    alt: "An attendee's Instagram story about the talk: “Workshopnya kurang lama tp insightful bgttt”, with a photo of the talk.",
  },
  {
    file: "testimonial-underdogs-indonesia-live-chat",
    w: 916,
    h: 1158,
    ratio: "4 / 5",
    who: "Underdogs Indonesia",
    meta: "Jun–Jul 2026 · Live chat during the session · 400+ and 200+ registrants across two sessions",
    alt: "Messages from attendees in the live chat of the session, praising the material and asking for the next session.",
  },
  {
    file: "testimonial-underdogs-indonesia-linkedin-message",
    w: 804,
    h: 206,
    ratio: "3 / 1",
    who: "Underdogs Indonesia",
    meta: "Jun–Jul 2026 · Message on LinkedIn after the session",
    alt: "A LinkedIn message from an attendee, thanking me for the insights of the session on automating a design system with Claude.",
  },
] as const;
