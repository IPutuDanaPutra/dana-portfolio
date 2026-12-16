// Copy of the Samsung Solve for Tomorrow case study, final copy from the owner's handoff package of 2026-12-15
// (content/content.json); use it verbatim (typographic apostrophes and quotes, "·", "→" included). The page's
// "More mentoring stories" use the live home-card copy (lib/content.ts). Confidentiality rules from that package:
// the students are minors, so no photos, no student, school or team names and no social accounts (only the
// project, CUbots, which Samsung published); no names of other winning teams; no testimonial (except the one
// message the owner approved on 2026-12-16, below, unnamed); "we discussed",
// never "I decided", for the hardware; "3rd nationally, high school category", never "international"; no
// claim that the author assessed proposals or shaped the evaluation; nothing new: no claims, numbers or quotes.

import type { CasePhoto } from "./case-photo";

/** Route of the detail page (the package's suggestion). */
export const SAMSUNG_CASE_PATH = "/mentoring/samsung-solve-for-tomorrow";

/** Link-preview picture (1200x630) in public/assets/mentoring/. */
export const SAMSUNG_CASE_OG_IMAGE =
  "/assets/mentoring/samsung-solve-for-tomorrow-cubots-why-og-1200x630.jpg";

/** The polaroids at the top: five collages from the CUbots project (square, drag-and-drop like BRI's), in the
 *  order of the story: the idea, the first sketch and render, then three rounds of testing. Names say what the
 *  file shows and carry no person, school or team name; the alt text describes the picture and does not repeat
 *  the claims written on the collages. The screenshots' carousel arrows and dots were cropped off. Faces of
 *  children are visible: consent is the owner's call (see STATUS). */
export const samsungPhotos: readonly CasePhoto[] = [
  {
    file: "samsung-solve-for-tomorrow-cubots-frog-robot-introduction-poster-square",
    widths: [320, 480],
    alt: "A notebook-paper poster introducing CUbots, a green frog-shaped robot with a wide open mouth in front of a red starburst, beside the words “introducing, CUbots” and “Let me teach CU”, with the Samsung Solve for Tomorrow logo at the top.",
  },
  {
    file: "samsung-solve-for-tomorrow-cubots-initial-sketch-and-3d-render-collage-square",
    widths: [320, 480],
    alt: "A notebook-paper collage titled “initial Sketch”: a hand-drawn blue and green sketch of a box-shaped frog robot with its measurements, three handwritten lines of dialogue about why the box is a frog, a grey 3D model, and a render of the green robot in a classroom.",
  },
  {
    file: "samsung-solve-for-tomorrow-cubots-testing-1-toddler-and-projected-cartoon-collage-square",
    widths: [320, 480],
    alt: "A notebook-paper collage titled “Fase Testing”, Testing #1: a toddler leans on a wooden table and reaches toward a cartoon projected onto it, with a yellow note and handwritten captions over the photo.",
  },
  {
    file: "samsung-solve-for-tomorrow-cubots-testing-2-children-at-projected-desk-collage-square",
    widths: [320, 480],
    alt: "A collage, Testing #2: children in batik school shirts and face masks lean over a desk and touch a bright projected screen, with handwritten captions in Indonesian over the photo.",
  },
  {
    file: "samsung-solve-for-tomorrow-cubots-testing-3-classroom-food-chain-lesson-collage-square",
    widths: [320, 480],
    alt: "A notebook-paper collage, Testing #3: a teacher in a face mask points at a screen showing a food-chain lesson while four laughing children in school uniforms lean toward the camera, with a yellow sticky note and the green eyes of the robot at the bottom.",
  },
];

/** The line under the polaroids, also the board's figcaption for screen readers and crawlers. */
export const SAMSUNG_PHOTOS_CAPTION =
  "Moments from the CUbots project, from the first sketch to three rounds of testing.";

/** Published (2026-12-15: the owner confirmed the permissions): indexable, in the sitemap and in public/llms.txt,
 *  linked from the home page's Samsung story card and from the home JSON-LD. Set it to false to pull the page
 *  back to unlisted (noindex, out of the sitemap, card not linked in Production; llms.txt is by hand). */
export const SAMSUNG_CASE_PUBLISHED = true;

/** The day the page went live, for Article `datePublished` and `article:published_time`. */
export const SAMSUNG_CASE_PUBLISHED_ON = "2026-12-15";

/** Whether the home page links to the page ("See details" on the Samsung card). */
export const SAMSUNG_CASE_LINKED =
  SAMSUNG_CASE_PUBLISHED || process.env.VERCEL_ENV !== "production";

export const samsungCase = {
  meta: {
    title: "Questions first, solutions second | I Putu Dana Putra",
    description:
      "How I mentored a high school team through design thinking to 3rd place nationally at Samsung Solve for Tomorrow 2024.",
  },
  hero: {
    eyebrow: "Mentoring · Samsung Solve for Tomorrow 2024",
    title: "Questions first, solutions second",
    lede: "Three high-school students were building CUbots, a projector that turns any flat surface into a touchscreen for classrooms. I mentored them online, mostly by asking questions. They placed 3rd nationally.",
    facts: [
      {
        label: "Role",
        value: "Technical Mentor, Product Design and Innovation",
      },
      {
        label: "Competition",
        value: "Samsung Solve for Tomorrow 2024, Indonesia",
      },
      {
        label: "Team",
        value: "Three high-school students",
      },
      {
        label: "Format",
        value: "Online sessions over Zoom",
      },
    ],
    stats: [
      {
        value: "600+",
        label: "teams signed up",
      },
      {
        value: "80",
        label: "teams in the semifinal",
      },
      {
        value: "3rd",
        label: "place nationally, high school category",
      },
    ],
  },
  program: {
    title: "The competition, in short",
    lead: "Samsung Solve for Tomorrow is a STEM competition and learning program built around AI. Teams from high schools and universities across Indonesia take part.",
    steps: [
      {
        label: "31 May to 22 Jun",
        title: "Sign-up",
        sub: "About 2,400 people in more than 600 teams signed up.",
        emphasis: false,
      },
      {
        label: "Early phase",
        title: "Design Thinking workshop",
        sub: "Four sessions of about 2.5 hours, open to every registered team.",
        emphasis: false,
      },
      {
        label: "18 Aug to 2 Oct",
        title: "Semifinal",
        sub: "80 teams, 40 of them high school. Mentoring, plus a class called “AI for Designer”.",
        emphasis: true,
      },
      {
        label: "26 Oct",
        title: "Winners",
        sub: "Announced by category, including high school.",
        emphasis: false,
      },
    ],
    paragraphs: [
      "The semifinal is where mentors met the teams. Samsung R&D Institute Indonesia and dibimbing.id invited me as a mentor in Product Design, Product Management, and Innovation.",
    ],
  },
  team: {
    title: "The team and their idea",
    lead: "One semifinal team had three high-school students and one idea: CUbots, a learning buddy for elementary school students.",
    shift: {
      from: {
        icon: "surface",
        title: "Any flat surface",
        sub: "Plain and ordinary.",
      },
      to: {
        icon: "tap",
        title: "A touchscreen",
        sub: "Projected by CUbots, for children to touch.",
      },
    },
    paragraphs: [
      "CUbots is an interactive projector. It puts a screen onto a flat surface and lets children touch it.",
      "We met online over Zoom, in a mentoring room shared with other teams and mentors.",
    ],
  },
  lane: {
    title: "How the team and I worked",
    lead: "Here is the semifinal, side by side. Read each row from left to right: what the team did, then what I did. The team built a product. I asked questions.",
    rows: [
      {
        label: "Semifinal opens",
        date: "18 Aug",
        team: "Joined a shared online mentoring room.",
        me: "Started with questions for the first two Design Thinking steps.",
      },
      {
        label: "A few weeks",
        date: "",
        team: "Kept asking how to make the interface easy and playful, and how to test it.",
        me: "Kept guiding with questions, one step at a time.",
      },
      {
        label: "Along the way",
        date: "",
        team: "Replaced the computer inside, a Jetson Nano, with an Intel NUC.",
        me: "Talked through the trade-offs with them.",
      },
      {
        label: "Session",
        date: "14 Sep",
        team: "Showed the robot’s body and a LiDAR test.",
        me: "Discussed LiDAR versus ultrasonic with them.",
      },
      {
        label: "Late September",
        date: "20 Sep",
        team: "Shared sketches, a 3D render, and three tests, including with children.",
        me: "Kept asking before advising. For finalists, go-to-market and fundraising came next.",
      },
    ],
    final: {
      label: "The result",
      text: "3rd place nationally, high school category",
    },
    paragraphs: [
      "The next sections zoom in on each lane. First my side, which is how I ask. Then the team’s side, which is what they questioned, chose, and showed.",
    ],
  },
  way: {
    title: "How I mentor: ask, don’t spoon-feed",
    lead: "In a competition, a mentor is tempted to hand over answers. I try to do the opposite. I guide with questions, and I use Design Thinking to put them in order.",
    shift: {
      from: {
        icon: "answer",
        title: "Spoon-feeding",
        sub: "The team gets a solution. The mentor owns the thinking.",
      },
      to: {
        icon: "ask",
        title: "Asking",
        sub: "The team finds the reason. The team owns the thinking.",
      },
    },
    paragraphs: [
      "A question is not a quiz. I ask it to open the thinking, then I wait for the team to answer in its own words. The next question builds on that answer.",
      "Design Thinking is a five-step way to solve problems, from understanding people to testing an idea. Each step has its own questions, so the steps tell me which question to ask next.",
    ],
    steps: [
      {
        label: "Step 1",
        title: "Empathize",
        sub: "Listen to the people you design for.",
      },
      {
        label: "Step 2",
        title: "Define",
        sub: "Name the real problem.",
      },
      {
        label: "Step 3",
        title: "Ideate",
        sub: "Come up with many ideas.",
      },
      {
        label: "Step 4",
        title: "Prototype",
        sub: "Make a rough version.",
      },
      {
        label: "Step 5",
        title: "Test",
        sub: "Try it with real people.",
      },
    ],
    effectsIntro: "A good question does three things for a team.",
    effects: [
      {
        label: "One",
        title: "It keeps the thinking with the team",
        sub: "The team reaches the idea, so the team owns it.",
      },
      {
        label: "Two",
        title: "It shows what they have not looked at",
        sub: "A gap becomes visible before it becomes a problem.",
      },
      {
        label: "Three",
        title: "It makes them say their reasons",
        sub: "A choice with a reason is easier to defend.",
      },
    ],
  },
  questions: {
    title: "What the questions looked like",
    lead: "The first-week recap lists questions for the first two steps, Empathize and Define. Here are two, from an education project.",
    heads: ["The question", "Why it matters"] as const,
    rows: [
      {
        n: 1,
        label: "The teachers",
        question: "How will the team understand teachers who feel uncomfortable with AI?",
        answer: "Teachers must say yes",
      },
      {
        n: 2,
        label: "The students",
        question: "How can the team reach students with different levels of literacy?",
        answer: "No single reading level",
      },
    ],
    paragraphs: [
      "Both questions are about people, not technology. That is the point of the first two steps: before anyone builds, ask who will use the product and what could stop them.",
    ],
  },
  weeks: {
    title: "The questions that kept coming back",
    lead: "Two questions came up again and again in our sessions: how do we make the interface easy and playful, and how do we test it?",
    steps: [
      {
        label: "Again and again",
        title: "The same two questions",
        sub: "How to make the interface easy and playful. How to test it.",
        emphasis: false,
      },
      {
        label: "Every session",
        title: "One step at a time",
        sub: "Online over Zoom, following the Design Thinking steps.",
        emphasis: false,
      },
      {
        label: "My rule",
        title: "Ask before advising",
        sub: "A question first, so the team does the thinking.",
        emphasis: true,
      },
    ],
    paragraphs: [
      "Neither question has one right answer. A team can look for the answer for a long time, so these are the moments where I am most tempted to give it. My rule stays the same: ask before I advise.",
    ],
  },
  choices: {
    title: "Choices we weighed together",
    lead: "Two choices were technical. I am a design mentor, but I helped the team compare the options. We discussed them together.",
    heads: ["The choice", "What we did"] as const,
    rows: [
      {
        choice: "Which small computer goes inside?",
        did: "We talked it through, and the team replaced an NVIDIA Jetson Nano, a small board built for AI projects, with an Intel NUC, a compact mini PC.",
      },
      {
        choice: "Which sensor: LiDAR or ultrasonic?",
        did: "We talked through both. LiDAR senses with light, ultrasonic with sound. The team showed its LiDAR test in a session.",
      },
    ],
    paragraphs: [
      "Hardware shapes how a product feels: how fast it reacts, how big it is, what it costs. That is why a design mentor joins this conversation.",
      "My part was to help the team compare the options and say why. The reasons were theirs to find.",
      "If the team reached the final, the next questions were how to bring CUbots to market, and how to fund it.",
    ],
  },
  showing: {
    title: "What the team showed",
    lead: "On 14 September, the team showed me CUbots over Zoom. By then their work covered four things.",
    tiles: [
      {
        label: "Draw",
        title: "Sketches",
        sub: "The idea, drawn out.",
      },
      {
        label: "Model",
        title: "A 3D render",
        sub: "The robot, modeled on screen.",
      },
      {
        label: "Build",
        title: "The robot’s body",
        sub: "Shown to me over Zoom.",
      },
      {
        label: "Test",
        title: "Three tests",
        sub: "Including testing with children.",
      },
    ],
    paragraphs: [
      "Each one answers a different question. Sketches show the idea. A render shows the form. A body shows what is built. Tests show whether it works, and for whom.",
      "That session also had a slide called “LiDAR Testing”. It was part of our talk about LiDAR versus ultrasonic.",
    ],
  },
  noticed: {
    title: "What stayed with me",
    lead: "The semifinal surprised me.",
    pair: [
      {
        icon: "bulb",
        title: "Young teams go deep",
        sub: "In my view, some projects matched or beat university student work. Many used AI and IoT.",
      },
      {
        icon: "coin",
        title: "They think about money early",
        sub: "Some teams were already planning how their idea could earn.",
      },
    ],
  },
  outcome: {
    title: "The result",
    lead: "On 26 October 2024, Samsung announced the winners. CUbots placed 3rd nationally in the high school category.",
    podium: {
      label: "Podium: CUbots placed 3rd",
      name: "CUbots",
      caption: "High school category, nationally",
    },
    paragraphs: [
      "The result belongs to the team. My part was to help them ask the questions along the way.",
    ],
  },
  principles: {
    title: "What this shows about how I teach",
    principles: [
      {
        n: "01",
        title: "I ask, I don’t spoon-feed.",
        text: "Questions kept the thinking in the team’s hands.",
      },
      {
        n: "02",
        title: "I give questions an order.",
        text: "Design Thinking showed which question comes next.",
      },
      {
        n: "03",
        title: "I help teams compare, not copy.",
        text: "On hardware, we weighed the options together.",
      },
      {
        n: "04",
        title: "I keep asking when the same problem returns.",
        text: "Easy to use, easy to test: I did not hand over an answer.",
      },
    ],
  },
  more: {
    title: "More mentoring stories",
  },
};

/** The one message the owner approved on 2026-12-16: a screenshot of an Instagram message from a team member,
 *  cropped to the bubble (no profile picture, no handles: the students are minors, so the page does not name
 *  them). `text` is the message lightly edited for spelling, for the JSON-LD review. */
export const samsungVoice = {
  shot: {
    file: "samsung-solve-for-tomorrow-cubots-team-thank-you-instagram-message",
    widths: [560, 848],
    width: 848,
    height: 336,
    alt: "An Instagram message from a CUbots team member: “thank cuu mas putu for the mentoringg and the help. Without the amazing support and help, we wouldnt make this farr. Thankk youu”, ending with a frog and a green heart, and a green heart reaction under it.",
  },
  text: "Thank you, Mas Putu, for the mentoring and the help. Without the amazing support and help, we wouldn’t make it this far.",
  who: "A CUbots team member",
  role: "Samsung Solve for Tomorrow 2024",
  source: "Instagram message",
} as const;
