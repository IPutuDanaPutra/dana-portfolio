// Copy of the BRI case study, final and approved by the owner; use it verbatim (typographic quotes, "·"
// and "↺" included). Source: the handoff package of 2026-12-14. Confidentiality rules from that package:
// no participant names, no Miro links or QR codes, no internal BRI details, no BRI / BINUS / Apple logos
// on the page (names as text only), no judging scores or rankings.

/** Route of the detail page. */
export const BRI_CASE_PATH = "/mentoring/bri";

/** Link-preview picture (1200x630 JPEG) in public/assets/mentoring/. */
export const BRI_CASE_OG_IMAGE = "/assets/mentoring/bri-workshop-og-1200x630.jpg";

export type BriPhoto = {
  /** File name in public/assets/mentoring/: `<file>-<width>.avif|webp`, square, both widths listed. */
  file: string;
  widths: readonly [number, number];
  alt: string;
};

/** The polaroids at the top of the page (square photos the visitor can drag around). They carry no caption
 *  on the page; the alt text is the description, for screen readers, search and AI. Faces are visible:
 *  consent or blur is an open item (see BRI_CASE_PUBLISHED). */
export const briPhotos: readonly BriPhoto[] = [
  {
    file: "bri-workshop-facilitator-with-microphone-between-tables-square",
    widths: [320, 480],
    alt: "Dana in a cream jacket walks between tables in a hotel meeting room holding a microphone, as a seated participant smiles at his laptop.",
  },
  {
    file: "bri-day-2-facilitator-at-group-table-miro-board-square",
    widths: [320, 480],
    alt: "Dana leaning over a group’s table on Day 2, with a shared board on the screen behind",
  },
  {
    file: "bri-workshop-facilitator-leaning-over-group-laptop-square",
    widths: [320, 480],
    alt: "Dana in a cream jacket bends over a table to look at a laptop with a group of seated participants in a warmly lit meeting room.",
  },
  {
    file: "bri-workshop-facilitator-guiding-group-at-table-square",
    widths: [320, 480],
    alt: "Dana in a dark jacket leans over a group’s table and points at a laptop, with a blue event backdrop behind.",
  },
];

/** The page is built but unlisted until the owner clears the open items (permission from BRI, BINUS and
 *  Apple Developer Academy; the backlog claim; participant consent for the faces in the photos).
 *  While false: noindex, left out of the sitemap, and the BRI story card on the home page is not a link.
 *  To publish: set true, then add the page to public/llms.txt by hand. */
export const BRI_CASE_PUBLISHED = false;

/** Whether the home page links to the page ("See details" on the BRI card). True once published, and in every
 *  environment that is not Vercel Production (local runs, Previews), so the owner can try the whole flow
 *  before it goes live; Production stays unlinked until BRI_CASE_PUBLISHED is true. */
export const BRI_CASE_LINKED = BRI_CASE_PUBLISHED || process.env.VERCEL_ENV !== "production";

export const briCase = {
  meta: {
    title: "Mentoring BRI engineers on real cases | I Putu Dana Putra",
    description:
      "How I taught senior BRI engineers to choose what to build, then turn it into a prototype with AI.",
  },
  hero: {
    eyebrow: "Teaching and facilitation · October 2026",
    title: "Mentoring BRI engineers on real cases",
    lede: "Senior engineers and squad leaders brought real product challenges. I taught them to choose what to build, then to turn it into a prototype with AI. Their solutions went into BRI’s product backlog.",
    facts: [
      {
        label: "Role",
        value: "Led the AI prototyping session. Supported Days 1 and 3.",
      },
      {
        label: "Program",
        value: "BRI Vibe Coding Challenge, with BINUS and Apple Developer Academy",
      },
      {
        label: "When",
        value: "29–31 October 2026, Bali",
      },
      {
        label: "Participants",
        value: "22 senior engineers and squad leaders, in five groups",
      },
    ],
    stats: [
      {
        value: "3",
        label: "days",
      },
      {
        value: "22",
        label: "participants",
      },
      {
        value: "135",
        label: "minute session",
      },
      {
        value: "5",
        label: "groups",
      },
    ],
  },
  shift: {
    title: "Engineers who build, asked to choose first",
    lead: "Engineers already know how to build. The harder skill is deciding what deserves to be built. That was the point of this program.",
    paragraphs: [
      "BRI, BINUS, and Apple Developer Academy invited squad leaders and senior engineers to turn a real product challenge into a prototype, with AI as their tool. Vibe coding, which means building software by prompting an AI, makes execution fast. It does not make thinking optional. Understanding the problem, choosing the feature, and judging the quality still belong to people.",
      "Three facilitators shared the three days, each owning one stage: framing the challenge, designing the prototype, building it in Swift. I led the middle one.",
    ],
    from: {
      title: "Build what we can",
      sub: "What engineers already do well",
    },
    to: {
      title: "Choose what we should",
      sub: "What this session practiced",
    },
  },
  role: {
    title: "My role across three days",
    lead: "I designed and led the middle session, then stayed in the room for the days around it.",
    steps: [
      {
        label: "Day 1 · 29 Oct",
        chip: "I supported",
        chipStyle: "outline",
        title: "Frame the challenge",
        sub: "Challenge-based learning, led by another facilitator.",
      },
      {
        label: "Day 2 · 30 Oct",
        chip: "I led",
        chipStyle: "filled",
        title: "Designing Prototype with AI",
        sub: "A 135-minute session.",
        emphasis: true,
      },
      {
        label: "Day 3 · 31 Oct",
        chip: "I supported",
        chipStyle: "outline",
        title: "Fix and present",
        sub: "Final fix and showcase, led by another facilitator.",
      },
    ],
    paragraphs: [
      "I supported both sessions I did not lead from within the groups. On Day 1, challenge-based learning (CBL) walked each group through three steps: engage, investigate, act. It ended with a challenge statement and a first solution idea. On Day 3, each group picked one finding, fixed it with AI agents, and presented to the BRI team.",
      "Before designing my session, I studied the next facilitator’s. I wanted the groups to feel one continuous program, not three separate workshops.",
    ],
  },
  design: {
    title: "How I designed the session",
    lead: "Four decisions shaped the 135 minutes.",
    cards: [
      {
        title: "Practice over lecture.",
        text: "My first draft was a 38-slide keynote. It looked polished, but nobody learns to choose by watching someone else choose. I rebuilt it as short methods, each ending with something the group had to produce.",
      },
      {
        title: "One case, start to finish.",
        text: "A simple dummy case, splitting a restaurant bill with friends, ran through every slide, example, and prompt. Participants followed one complete example before facing their own challenge.",
      },
      {
        title: "Cut the scope.",
        text: "The session taught one skill: choosing and cutting. Each group committed to the smallest complete path, ranked its features, named one assumption to test first, and set two measurable success criteria.",
      },
      {
        title: "Work inside the client’s rules.",
        text: "Only BRI-licensed AI tools were allowed, so I rebuilt my demos and examples around them.",
      },
    ],
  },
  questions: {
    title: "Five questions, one prototype",
    lead: "Each group worked on one board with five boxes. Every box asked one question, and the group answered it before moving on.",
    questions: [
      {
        n: 0,
        label: "Material",
        question: "Which idea do we carry on?",
        answer: "One idea from Day 1",
      },
      {
        n: 1,
        label: "Choose",
        question: "Is it a real need?",
        answer: "Keep, later, or drop",
      },
      {
        n: 2,
        label: "Flow",
        question: "What is the smallest path?",
        answer: "One complete path",
      },
      {
        n: 3,
        label: "Scope",
        question: "What ships first?",
        answer: "Must, Should, Could, Won’t",
      },
      {
        n: 4,
        label: "Measure",
        question: "How will we know it works?",
        answer: "One test, two criteria",
      },
    ],
    paragraphsBefore: [
      "The order was deliberate: decide what to build, draw the smallest path, cut the features, define success. Choosing came first, building came last.",
      "Then the AI came in. It turned each group’s board into a first draft of the requirements and a clickable prototype. From there, the learning was about judgment: participants checked every draft against their own board and corrected it before moving on.",
    ],
    whoDoesWhat: [
      {
        n: 1,
        chip: "People",
        chipStyle: "filled",
        title: "Answer the five questions",
        sub: "Each group, on its own board.",
      },
      {
        n: 2,
        chip: "AI",
        chipStyle: "dashed",
        title: "Draft the prototype",
        sub: "Requirements and a clickable prototype.",
      },
      {
        n: 3,
        chip: "People",
        chipStyle: "filled",
        title: "Check every draft",
        sub: "Against the group’s own board.",
        emphasis: true,
      },
      {
        n: 4,
        chip: "People",
        chipStyle: "filled",
        title: "Turn fixes into rules",
        sub: "So the next draft starts better.",
      },
    ],
    paragraphsAfter: [
      "Two prompts show the idea. One was only allowed to list problems, never to fix them. Another turned a design complaint into a permanent rule, so the system learned, not just the screen.",
    ],
  },
  rehearsal: {
    title: "Rehearsing the session as a participant",
    lead: "Before Day 1, I ran the whole session myself, playing a participant with dummy data.",
    steps: [
      {
        n: 1,
        title: "Play a participant",
        sub: "Use dummy data.",
      },
      {
        n: 2,
        title: "Spot what breaks",
        sub: "A small misread travels downstream.",
        emphasis: true,
      },
      {
        n: 3,
        title: "Fix the material",
        sub: "Change the session, not the people.",
      },
      {
        n: 4,
        title: "Run it again",
        sub: "Until it holds.",
      },
    ],
    loopbar: "↺ Repeat until the session holds",
    paragraphs: [
      "It was worth the time. A small misreading at the start, such as a “nice to have” feature read as “not this time”, does not stay small. It travels into the requirements, then the tasks, then the code. That is why a person checked every step.",
      "Late in preparation, I learned that the challenges were real BRI product features. I rewrote the guide so groups described the problem and the flow, leaving out internal numbers and code.",
    ],
  },
  journey: {
    title: "From real problem to real solution",
    lead: "Groups started from real problems in their own product work. They left with real solutions, and those solutions entered BRI’s product backlog.",
    steps: [
      {
        label: "Day 1",
        title: "Real problem",
        sub: "Framed with CBL.",
      },
      {
        label: "Day 2",
        title: "Prototype",
        sub: "Built with AI.",
      },
      {
        label: "Day 3",
        title: "Real solution",
        sub: "Fixed and presented.",
      },
      {
        label: "After",
        title: "BRI’s backlog",
        sub: "Where the solutions went.",
        style: "dark",
      },
    ],
  },
  principles: {
    title: "What this shows about how I teach",
    principles: [
      {
        n: "01",
        title: "I design for the whole journey.",
        text: "My work started before my session and continued after it, so the groups never felt a seam.",
      },
      {
        n: "02",
        title: "I trust structure over lectures.",
        text: "One question at a time, one running case, and a “done when” line for every step. Senior engineers practiced instead of listening.",
      },
      {
        n: "03",
        title: "I rehearse before I teach.",
        text: "I test my own material the way a product is tested, before anyone sits down.",
      },
      {
        n: "04",
        title: "I keep people in charge.",
        text: "AI drafts. People decide.",
      },
      {
        n: "05",
        title: "I adapt in the open.",
        text: "When the client’s constraints changed, the materials changed with them.",
      },
      {
        n: "06",
        title: "I stay for the whole program.",
        text: "Being in the room on Days 1 and 3 showed me what the groups needed from my session.",
      },
    ],
  },
  more: {
    title: "More mentoring stories",
    footerLink: "← Back to mentoring stories",
  },
};
