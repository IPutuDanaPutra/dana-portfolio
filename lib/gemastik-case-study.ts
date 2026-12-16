// Copy of the GEMASTIK case study, final copy from the owner's handoff package of 2026-12-15; use it verbatim
// (typographic apostrophes and quotes, "·", "→" included). The page's "More mentoring stories" use the live
// home-card copy (lib/content.ts), not the package's proposed lines. Confidentiality rules from that package:
// no advisor names, no team member names (except the first names on the thank-you messages, below, which the
// owner approved on 2026-12-16), no quotes from the jury's written comments (the three cards are
// paraphrases), nothing about payment or fees, no exact usability scores or survey sizes, no legal
// conclusions (the page says the author is not a lawyer), no new claims, numbers or quotes.

import type { CasePhoto } from "./case-photo";

/** Route of the detail page. */
export const GEMASTIK_CASE_PATH = "/mentoring/gemastik";

/** Link-preview picture (1200x630) in public/assets/mentoring/. */
export const GEMASTIK_CASE_OG_IMAGE = "/assets/mentoring/gemastik-lantern-og-1200x630.jpg";

/** The polaroids at the top (portrait collages of the team's work, drag-and-drop like BRI's). Names say what
 *  the file shows; none names a person or the team (package rule). The alt text is the description, since the
 *  polaroids carry no caption. Faces are visible: consent is part of the owner's open item 1. */
export const gemastikPhotos: readonly CasePhoto[] = [
  {
    file: "gemastik-lentera-team-work-documentation-photo-grid-portrait",
    widths: [320, 480],
    ratio: 4 / 3,
    alt: "A page of photo documentation from the LENTERA project: a grid of twenty-eight snapshots of the students working at laptops in cafés, offices and meeting rooms, and posing together in blue jackets.",
  },
  {
    file: "gemastik-lentera-laptop-paper-app-and-whiteboard-collage-portrait",
    widths: [320, 480],
    ratio: 4 / 3,
    alt: "A collage of four moments from the LENTERA project: a laptop with a colorful wallpaper, the first page of the team's competition paper on a phone, a friendly pause screen of the app with a lantern-holding mascot, and a whiteboard covered in iteration notes.",
  },
  {
    file: "gemastik-lentera-proposal-app-team-and-studio-collage-portrait",
    widths: [320, 480],
    ratio: 4 / 3,
    alt: "A collage from the LENTERA project: the proposal open on a phone, the app's counseling screen held up to the camera, three students posing in front of computers, selfies at a café table, and a small video studio with a blue wall.",
  },
  {
    file: "gemastik-lentera-prototype-flow-storyboard-and-video-stills-collage-portrait",
    widths: [320, 480],
    ratio: 4 / 3,
    alt: "A collage of the team's making of LENTERA: a prototype flow in a design tool on a laptop, a hand-drawn storyboard, a video call with a teammate, and a contact sheet of stills from the team's demo video.",
  },
  {
    file: "gemastik-xix-ux-division-award-slides-collage-portrait",
    widths: [320, 480],
    ratio: 4 / 3,
    alt: "Two announcement slides from the GEMASTIK XIX 2026 user experience division, one for the 3rd-place medal and one for Best Paper, with a photo of three teammates resting in a lounge between them.",
  },
];

/** The line under the polaroids, also the board's figcaption for screen readers and crawlers. */
export const GEMASTIK_PHOTOS_CAPTION =
  "Moments from the LENTERA team, Universitas Airlangga, Surabaya.";

/** Published (2026-12-15: the owner confirmed the permissions): indexable, in the sitemap and in
 *  public/llms.txt, linked from the home page's GEMASTIK story card and from the home JSON-LD. Set it to false
 *  to pull the page back to unlisted (noindex, out of the sitemap, card not linked in Production; llms.txt is
 *  by hand). */
export const GEMASTIK_CASE_PUBLISHED = true;

/** The day the page went live, for Article `datePublished` and `article:published_time`. */
export const GEMASTIK_CASE_PUBLISHED_ON = "2026-12-15";

/** Whether the home page links to the page ("See details" on the GEMASTIK card). */
export const GEMASTIK_CASE_LINKED =
  GEMASTIK_CASE_PUBLISHED || process.env.VERCEL_ENV !== "production";

export const gemastikCase = {
  meta: {
    title: "From jury critique to the podium | I Putu Dana Putra",
    description:
      "How I coached a student team from three hard jury comments to 3rd place and Best Paper at GEMASTIK XIX 2026.",
  },
  hero: {
    eyebrow: "Mentoring · GEMASTIK XIX 2026",
    title: "From jury critique to the podium",
    lede: "A student team brought me three hard jury comments about LENTERA, their recovery app for people affected by online gambling. We turned the critique into a sharper case. They finished 3rd and won Best Paper in UI/UX.",
    alt: "A lantern glowing at 2 a.m.",
    facts: [
      {
        label: "Role",
        value: "Product Design and Research Mentor",
      },
      {
        label: "Competition",
        value: "GEMASTIK XIX 2026, UI/UX Design",
      },
      {
        label: "Team",
        value: "Students from Universitas Airlangga",
      },
      {
        label: "Format",
        value: "Two live sessions, with written support over chat",
      },
    ],
    stats: [
      {
        value: "Oct–Nov",
        label: "2026, mentoring period",
      },
      {
        value: "3rd",
        label: "place in the UI/UX category",
      },
      {
        value: "Best Paper",
        label: "also awarded in UI/UX",
      },
    ],
  },
  bet: {
    title: "The app, and its big bet",
    lead: "LENTERA is a recovery companion for people trying to quit online gambling. The team made one big bet: recovery works best when it is the user’s own choice, with no forced blocking.",
    shift: {
      from: {
        icon: "shield",
        title: "The bet",
        sub: "Voluntary recovery. No forced blocking, no shame.",
      },
      to: {
        icon: "moon",
        title: "The catch",
        sub: "The user has to open the app, at the hour they are weakest.",
      },
    },
    paragraphs: [
      "It was a thoughtful idea, backed by a survey, interviews, and a competitor audit. Then the qualifying round sent back three comments.",
    ],
  },
  jury: {
    title: "What the jury was really asking",
    lead: "Three jurors, three tones. Read closely, they asked one question.",
    cards: [
      {
        juror: "Juror A",
        tone: "Brief",
        text: "Keep the design stages connected.",
      },
      {
        juror: "Juror B",
        tone: "Warm",
        text: "Strong process and polish. Will people actually use it?",
      },
      {
        juror: "Juror C",
        tone: "Direct",
        text: "The app relies on the user opening it at their weakest moment.",
      },
    ],
    result: {
      icon: "moon",
      title: "Will it help at 2 a.m.?",
      sub: "One question, three tones.",
    },
    paragraphs: [
      "The warmest comment was not a safe one. It asked what the hardest one asked, only more softly: will someone really open this app at 2 a.m., when the urge hits? That is the catch in the bet. So the work shifted from craft, how well something is made, to impact, whether it helps.",
    ],
  },
  lane: {
    title: "How the team and I worked",
    lead: "Here are the next weeks, side by side. The team kept building. I read, diagnosed, and coached.",
    rows: [
      {
        label: "Before",
        date: "",
        team: "Researched, designed, and tested in two rounds.",
        me: "Not involved yet.",
      },
      {
        label: "The comments",
        date: "30 Sep",
        team: "Received three hard jury comments.",
        me: "Read between the lines. Checked the proposal and its numbers.",
      },
      {
        label: "Session 1",
        date: "1 Oct",
        team: "Recomputed the numbers, then worked through the hardest comment.",
        me: "Led the critique session. Asked, did not solve.",
      },
      {
        label: "Over chat",
        date: "After Session 1",
        team: "Sent business, legal, and pricing questions.",
        me: "Sent each decision back to their own research.",
      },
      {
        label: "Session 2",
        date: "14 Oct",
        team: "Prepared the final presentation.",
        me: "Ran a last check of design and business approach.",
      },
    ],
    final: {
      label: "The final",
      text: "3rd place and Best Paper in UI/UX",
    },
    paragraphs: ["Everything on my side began with a diagnosis."],
  },
  found: {
    title: "What I found in the proposal",
    lead: "I read the whole proposal and recalculated its evaluation data myself. Some parts were solid. Others would not survive a tough jury.",
    strong: [
      {
        title: "A real, heavy problem",
        sub: "Clear urgency, on a topic few UX teams touch.",
      },
      {
        title: "Research in layers",
        sub: "Survey, interviews, forums, competitor audit.",
      },
      {
        title: "Calm, consistent design",
        sub: "A tidy system, gentle words, no shame.",
      },
      {
        title: "Privacy built in",
        sub: "Personal data stays on the device.",
      },
    ],
    shaky: [
      {
        title: "A usability score was miscalculated",
        sub: "The headline number did not match the raw answers.",
      },
      {
        title: "It relied on the user’s initiative",
        sub: "At the weakest hour, the app waited to be opened.",
      },
      {
        title: "A claim did not match the product",
        sub: "The title promised more than the app did.",
      },
      {
        title: "No plan for funding or discovery",
        sub: "Who pays, and how a person in crisis finds the app.",
      },
    ],
    paragraphs: [
      "A polished interface can hide weak claims. That is why I checked the numbers before the design.",
    ],
  },
  session1: {
    kicker: "Session 1 · 1 October",
    title: "Session 1: how I planned the hour",
    lead: "I met the team for one hour. I planned it so they would hear hard feedback and still feel proud of their work.",
    agenda: [
      {
        minutes: 5,
        title: "Appreciate",
        text: "Start with two or three real strengths, so the critique lands on trust.",
        longest: false,
      },
      {
        minutes: 10,
        title: "Numbers first",
        text: "Recalculate the usability score (a standard “how easy was it to use?” survey) from the raw answers. Finding your own error beats the jury finding it.",
        longest: false,
      },
      {
        minutes: 25,
        title: "The hardest comment",
        text: "No fix from me. I asked questions until the team found the idea.",
        longest: true,
      },
      {
        minutes: 15,
        title: "Agree priorities",
        text: "One table: what to fix first, who owns it, by when.",
        longest: false,
      },
      {
        minutes: 5,
        title: "Close",
        text: "Repeat one message.",
        longest: false,
      },
    ],
    paragraphs: [
      "Two blocks carried the weight, the 25 minutes and the 15. The next two sections open each one.",
      "Every critique was framed as a step up from craft to impact, never as something wrong.",
    ],
  },
  questions: {
    kicker: "Session 1 · Block 3 of 5 · 25 minutes",
    title: "Questions instead of answers",
    lead: "For the hardest comment, I did not hand over a fix. I asked three questions. Each one nudged the team toward the same idea.",
    heads: ["I asked", "So the team saw"],
    rows: [
      {
        n: 1,
        label: "The moment",
        question:
          "Walk me through your user’s 2 a.m., from the urge to the deposit. Where does the app come in?",
        answer: "The app has to start the help",
      },
      {
        n: 2,
        label: "The evidence",
        question: "Three experts asked for blocking. If we say no, what is our proof?",
        answer: "The user can choose blocking",
      },
      {
        n: 3,
        label: "The day after",
        question: "On day 30, why does your user still open the app?",
        answer: "The user needs a reason to return",
      },
    ],
    paragraphsBeforeShift: [
      "Put together, they led to one idea: commit in advance. Like Ulysses asking to be tied to the mast before the sirens, the user sets the rules while calm, such as blocking gambling sites at night. The app then enforces them at the weak hour.",
    ],
    shift: {
      from: {
        icon: "phone",
        title: "Remember to open the app",
        sub: "Today: the user carries the load at the hardest moment.",
      },
      to: {
        icon: "shield",
        title: "Choose the rules while calm",
        sub: "The idea: the user decides early, the app acts later.",
      },
    },
    paragraphs: ["The choice stays voluntary. Only its timing changes."],
  },
  plan: {
    kicker: "Session 1 · Block 4 of 5 · 15 minutes",
    title: "Deciding what to fix first",
    lead: "With the idea clear, the team still had more to do than time. We sorted the work by three questions: how much does it matter, which jury concern does it answer, and how hard is it? That gave this order.",
    steps: [
      {
        label: "This week",
        title: "Fix the numbers",
        sub: "Correct the usability score and say plainly what each test measured.",
        emphasis: true,
      },
      {
        label: "Next",
        title: "Show the new idea",
        sub: "Put it in the prototype the final jury will see.",
        emphasis: false,
      },
      {
        label: "On the side",
        title: "Map how users find the app",
        sub: "One page: how a person finds it, starts, and stays.",
        emphasis: false,
      },
      {
        label: "If time allows",
        title: "Retest",
        sub: "Test again with tasks that do not hint where to tap.",
        emphasis: false,
      },
    ],
    skipped: "Skipped on purpose: new features, a higher score, polished micro-interactions",
    paragraphs: [
      "Why skip them? The jury had not questioned the interface. Polishing it would have pulled the team away from the questions the jury did ask.",
    ],
  },
  research: {
    kicker: "Over chat · After Session 1",
    title: "After the session: back to their own research",
    lead: "Over the next days the team sent questions about money, law, and pricing. I rarely answered from scratch. I pointed back to what their own research had already found.",
    qa: [
      {
        question: "Should counseling be paid with coins or a balance?",
        answer:
          "No. Their own proposal quoted a former gambling developer: digital balances make money feel unreal. Coins would borrow the same trick as gambling sites.",
      },
      {
        question: "Is a terms-and-conditions checkbox enough for login?",
        answer:
          "I asked what login was for in the first place, since “no login” was why testers felt safe. I also said I am not a lawyer, and pointed them to the law’s own text and their campus legal clinic.",
      },
    ],
    paragraphsBeforeQuote: ["On pricing, I gave them one image to hold on to."],
    quote: {
      text: "The fire extinguisher is always free. Rebuilding the house is what you pay for.",
      caption: "The analogy I gave the team.",
    },
    freePaid: [
      {
        icon: "ring",
        title: "Always free",
        sub: "Help in a crisis: the pause screen, crisis referrals, basic progress.",
      },
      {
        icon: "house",
        title: "Worth paying for",
        sub: "Rebuilding afterward: deeper programs, human counselors, extra comfort.",
      },
    ],
    paragraphs: [
      "No upsell on the crisis screen. The person in recovery should not carry the bill either. So who pays? Campuses, employers, and banks, because they share the loss too.",
    ],
  },
  final: {
    kicker: "Session 2 · 14 October",
    title: "Preparing for the final",
    lead: "On 14 October, Session 2 got the team ready to present. We set one rule: every jury concern needs an answer the team can say out loud.",
    heads: ["The concern", "The answer we prepared"],
    pairs: [
      {
        who: "Juror C",
        concern: "Will people open it at their weakest moment?",
        answer: "Rules chosen in advance, help that starts by itself, a crisis path",
      },
      {
        who: "Juror A",
        concern: "Do the stages connect?",
        answer: "One page linking each finding to an idea, a feature, and a measure",
      },
      {
        who: "Juror B",
        concern: "Will people actually use it?",
        answer: "A campus pilot, and partners who point users to it",
      },
      {
        who: "The numbers",
        concern: "Is the evidence honest?",
        answer: "A corrected score, and tests labeled for what they are",
      },
    ],
    paragraphs: [
      "The team presented in the final and finished 3rd, with Best Paper in the UI/UX category.",
    ],
  },
  principles: {
    title: "What this shows about how I teach",
    principles: [
      {
        n: "01",
        title: "I read between the lines.",
        text: "Three comments, three tones, one problem.",
      },
      {
        n: "02",
        title: "I check the numbers first.",
        text: "We recomputed the usability score from raw answers before the final jury could.",
      },
      {
        n: "03",
        title: "I ask before I advise.",
        text: "I plan sessions so the team can reach the idea itself.",
      },
      {
        n: "04",
        title: "I send decisions back to their research.",
        text: "Their own findings were my strongest argument.",
      },
      {
        n: "05",
        title: "I treat ethics as a feature.",
        text: "No upsell in a crisis, no renewal traps, no coin balances.",
      },
      {
        n: "06",
        title: "I say where my expertise ends.",
        text: "On law, I said I am not a lawyer and pointed to the source.",
      },
    ],
  },
  more: {
    title: "More mentoring stories",
  },
} as const;

/** Thank-you messages from the team's WhatsApp group, approved by the owner on 2026-12-16: the screenshot of
 *  the phone's notifications as it was, and `quotes` the English of what three of the team wrote (the
 *  Indonesian is in the picture; the English is lightly edited, and used for the JSON-LD reviews too). */
export const gemastikVoices = {
  shot: {
    file: "gemastik-team-thank-you-whatsapp-notifications",
    widths: [320, 640],
    width: 640,
    height: 850,
    alt: "Five WhatsApp notifications on a phone lock screen, from the group “lezgo gemastik”, in which three students of Universitas Airlangga thank their mentor in Indonesian: “makasih banyak mass yaallah makasih banyak atas bimbingannya selama ini”, “masss makasih banyakk mas danaa sumpah aku sampe bingung harus ngomong apalagi”, “TERIMAKAASSIHH BANYAAKKKKK KAKKK DANAAAAAAAAA”, and “MAS DANAAAAAA HIBUBUUHBUHUHUHUHUHUUHUHHU MAKASII BANYAAAAAKKK BANYAK BANYAK YA MASSSSSS”.",
  },
  quotes: [
    {
      who: "Dio",
      text: "Thank you so much, Mas, truly. Thank you for all your guidance this whole time. Mas Dana, honestly, I don’t even know what to say.",
    },
    { who: "Annisa", text: "Thank you so much, Kak Dana!" },
    { who: "Raesutha", text: "Mas Dana! Thank you so much, so much, so very much!" },
  ],
  who: "The LENTERA team",
  role: "Universitas Airlangga",
  source: "Team WhatsApp group",
} as const;
