import type { Glance, Pic, Stat } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the BASRA Mobile App page, from the owner's handoff of 2026-12-22 (`BASRA-Mobile-App.zip`).
// The copy is final (verbatim, first person): change a string only when the owner says so. Pictures are baked by
// docs/tools/bake-project-images.py into public/assets/work/; the names say what each shows. The numbers on the page
// come from the project proposal (arrivals down by up to 99%, 1 in 3 potential tourists cancelling, a market of about
// 16M tourists a year); the Rp 31.9 trillion figure is the proposal's projection, not a result. There are no result
// numbers: add none. Two things of the handoff are placeholders and are NOT on the page until they exist: the
// walkthrough video ("Video coming soon") and the prototype link ("to be added").

export const BASRA_PATH = `${WORK_PATH}/basra-mobile-app`;
export const BASRA_FIGMA_URL =
  "https://www.figma.com/design/PqjHIwYqpjwD1SNy8L7IWx/Basra-Mobile-App-Design";

const N = "basra-mobile-app";

/** The meta description (the lede is 292 characters; search results cut near 160). */
export const BASRA_DESCRIPTION =
  "I was the only UI/UX designer on BASRA, a tourism app made with the Central Bank of Indonesia that scores how safe each place is. 2021.";

export type Barrier = { title: string; text: string; app: string };
export type FlowStep = { title: string; text: string; file: string; alt: string };
export type Swatch = { token: string; name: string; hex: string };
export type PatternCard = { title: string; text: string; file: string; alt: string };

export const BASRA = {
  eyebrow: "Central Bank of Indonesia · Tourism · 2021",
  title: "BASRA Mobile App",
  lede: "When the tourists stopped coming, the economy of Bali Nusra felt it. BASRA was built to bring them back by answering the one question keeping them home: is it safe? It recommends CHSE-certified places to stay, eat and visit, scores each one, and plans the trip with AI. I was the only UI/UX designer on it.",
  glance: [
    { label: "Role", value: "Sole UI/UX Designer" },
    { label: "Year", value: "2021" },
    { label: "Partner", value: "Central Bank of Indonesia" },
    { label: "Platform", value: "Mobile app" },
  ] satisfies Glance,
  hero: {
    kicker: "BASRA, the Bali Nusra Robo Advisor",
    title: "Is it safe to go?",
    text: "The question behind every cancelled trip. BASRA answers it before a visitor books.",
    tags: ["CHSE-certified places", "AI itinerary", "Bali, NTB, NTT"],
    bg: `${N}-hero-background-blue-and-yellow-waves`,
    phones: `${N}-hero-three-phones-recommendations-home-itinerary`,
    phonesNarrow: `${N}-hero-three-phones-recommendations-home-itinerary-narrow`,
    alt: "BASRA on three phones: accommodation list, home with the COVID-19 risk map, and an itinerary",
    caption:
      "BASRA on three screens: the recommendations, the home with its COVID-19 risk map, and a planned itinerary.",
  },
  note: {
    label: "A note on when this was made",
    title: "Made in college, at the start of my UI/UX journey",
    text: "This is work from 2021, when I was a student taking my first steps in UI/UX. With the Bali office of the Central Bank of Indonesia, we set out to help the economy of Bali Nusra get back on its feet during the pandemic. What you see here is the interface and the interactive prototype I made for the MVP and for the presentation to the Provincial Government of Bali. It is early work, kept as it was.",
  },
  outcome: {
    title: "Outcome",
    lead: "Backed by the local and provincial governments of Bali, and well received.",
    text: [
      "BASRA was a collaboration with the Central Bank of Indonesia. The interactive prototype carried it from idea to MVP development, and into the room with the Provincial Government of Bali.",
    ],
  },
  problem: {
    title: "When the tourists stopped coming",
    stats: [
      { n: "Up to 99%", text: "fall in visitor arrivals to Bali during COVID-19" },
      { n: "1 in 3", text: "potential tourists cancelled, out of fear of infection" },
      { n: "16M", text: "tourists a year to Bali Nusra, the market the proposal aimed at" },
    ] satisfies Stat[],
    text: [
      "Tourism drives the economy of Bali Nusra, and COVID-19 nearly stopped it. Even as the reopening neared, fear kept people at home.",
      "The facts a worried traveller needed were scattered across different apps. The government needed one app that brought them together before the reopening planned for October 2021.",
      "A lot was riding on it. The proposal counted on a potential Rp 31.9 trillion for regional GDP, with the G20 in Bali in 2022 and MotoGP in NTB ahead.",
    ],
  },
  role: {
    title: "One designer, the whole experience",
    text: [
      "I was the only UI/UX designer on BASRA, working as Co-Founder and Chief Design Officer. From the first user flow to the prototype shown to the Provincial Government, the experience was mine to shape.",
    ],
    items: [
      {
        title: "Flow and structure",
        text: "The path from sign-up to a finished itinerary, mapped so every step feels fluid and easy to follow.",
      },
      {
        title: "Interface",
        text: "A user-friendly UI in BASRA blue and yellow, with a safety score on every place.",
      },
      {
        title: "Interactive prototype",
        text: "Prototypes that guided MVP development and carried the story to the Provincial Government of Bali.",
      },
    ],
  },
  barriers: {
    title: "Turning fear into a decision",
    text: [
      "Tourists would only return once they felt safe. So every barrier to that feeling became something a visitor can see, and act on.",
    ],
    items: [
      {
        title: "Fear of infection",
        text: "A safety score and a CHSE tag sit on every place. Tap in, and Safety Info shows what the score is made of: CHSE status, zone, vaccinated patrons, reviews and visitor risk.",
        app: "Recommendations, Safety Info",
      },
      {
        title: "Scattered answers",
        text: "One short survey, then one list. Where to stay, eat and visit, all in one place.",
        app: "Survey, Recommendations",
      },
      {
        title: "Planning from scratch",
        text: "BASRA builds the itinerary day by day, with nearby places grouped and travel kept short. The visitor can still make it their own.",
        app: "Itinerary",
      },
      {
        title: "A situation that keeps changing",
        text: "If a place stops being safe, BASRA says so. The home screen keeps the COVID-19 risk map close, and the PeduliLindungi app one tap away.",
        app: "Alert, Home",
      },
      {
        title: "A region that needs data",
        text: "Behind the app, the government gets a picture of who is travelling and what they are looking for.",
        app: "Behind the app",
      },
    ] satisfies Barrier[],
  },
  flow: {
    title: "From sign-up to a safe trip, in six steps",
    text: [
      "One direction, no detours. Each step answers one thing, and each has the screen it lives on.",
    ],
    stepLabel: "Step",
    steps: [
      {
        title: "Sign up",
        text: "Register once with a valid NIK, the Indonesian ID number.",
        file: `${N}-step-1-sign-up-screen`,
        alt: "Sign up screen",
      },
      {
        title: "Tell BASRA",
        text: "Pick districts and answer a few short questions, including whether everyone in the party is vaccinated.",
        file: `${N}-step-2-tell-basra-survey-and-districts-screen`,
        alt: "Tell BASRA screen",
      },
      {
        title: "Choose",
        text: "Stays, restaurants and attractions arrive with a safety score. Pick what fits, and rent transport too.",
        file: `${N}-step-3-choose-accommodation-screen`,
        alt: "Choose screen",
      },
      {
        title: "Plan",
        text: "BASRA lines the choices up day by day, grouped by proximity and short travel. Change anything.",
        file: `${N}-step-4-plan-itinerary-screen`,
        alt: "Plan screen",
      },
      {
        title: "Get the verdict",
        text: "The whole trip gets one score, and the details land in the inbox.",
        file: `${N}-step-5-verdict-process-done-screen`,
        alt: "Get the verdict screen",
      },
      {
        title: "Stay informed",
        text: "Real-time updates and notifications follow, in the app and by email.",
        file: `${N}-step-6-stay-informed-home-screen`,
        alt: "Stay informed screen",
      },
    ] satisfies FlowStep[],
  },
  indicators: {
    label: "From the project proposal",
    title: "What sits behind 98% Safe",
    text: "Six indicators feed every score a visitor sees.",
    items: [
      "CHSE certification",
      "COVID-19 risk-zone colour",
      "Vaccination rate and new cases",
      "Distance to the nearest health facility",
      "PPKM status",
      "Visit density",
    ],
  },
  chapters: {
    title: "Five chapters of a trip",
    text: [
      "The app follows the trip itself, from first launch to coming back. The groups mirror the sections of the Figma file.",
    ],
    groups: [
      { title: "Start", items: ["Onboarding", "Sign in", "Sign up", "Create username"] },
      { title: "Tell BASRA", items: ["Survey", "Districts"] },
      {
        title: "Choose",
        items: ["Accommodation", "Attraction", "Amenities", "Transportation"],
      },
      { title: "Plan", items: ["Itinerary", "Process done"] },
      {
        title: "Come back",
        items: ["Home", "Alert", "Navigation: Home, Itinerary, Settings, Profile"],
      },
    ],
  },
  app: {
    title: "The app, chapter by chapter",
    text: [
      "Five moments from the app, as I designed them in 2021. Each one answers a worry a visitor would have.",
    ],
    chapters: [
      {
        label: "Chapter 1",
        title: "Ask before recommending",
        text: "BASRA starts with questions: which districts, and whether everyone in the party is vaccinated. Safety is part of the conversation from the first screens.",
        pic: {
          file: `${N}-chapter-1-districts-and-vaccination-question`,
          w: 1920,
          h: 1120,
          caption: "Choosing districts, and the vaccination question that comes with the survey.",
        },
      },
      {
        label: "Chapter 2",
        title: "Three kinds of place, one standard",
        text: "Stay, visit, eat. Every list carries the same signals: a safety score, a rating and category tags, so places can be compared at a glance.",
        pic: {
          file: `${N}-chapter-2-accommodation-attractions-and-amenities-with-scores`,
          w: 1920,
          h: 1120,
          caption: "Accommodation, attractions and amenities, each place with its score.",
        },
      },
      {
        label: "Chapter 3",
        title: "Show the proof",
        text: "Open a place and its Safety Info lays out what the score is made of: CHSE status, zone, vaccinated patrons, reviews and visitor risk. The score is explained, not just stated.",
        pic: {
          file: `${N}-chapter-3-place-detail-and-safety-info`,
          w: 1920,
          h: 1120,
          caption: "A place in detail, and the Safety Info behind its score.",
        },
      },
      {
        label: "Chapter 4",
        title: "The plan, and the verdict",
        text: "The itinerary lays out each day, and the whole trip gets one score: Your itinerary is 98% Safe. The details follow by email.",
        pic: {
          file: `${N}-chapter-4-itinerary-and-safety-verdict`,
          w: 1920,
          h: 1120,
          caption: "The itinerary day by day, and the safety verdict for the whole trip.",
        },
      },
      {
        label: "Chapter 5",
        title: "Still watching after the plan is made",
        text: "Conditions change, so BASRA keeps watching. An alert says when a place is not safe at the moment, and the home screen keeps the COVID-19 check one tap away.",
        pic: {
          file: `${N}-chapter-5-alert-and-pedulilindungi-call-out`,
          w: 1920,
          h: 1120,
          caption:
            "A notification when a place is not safe, and the call-out to the PeduliLindungi app.",
        },
      },
    ] satisfies { label: string; title: string; text: string; pic: Pic }[],
  },
  system: {
    title: "A small design system, taken from the real screens",
    text: [
      "The Figma file has no components page, so I took the parts from the screens. Colour, type, radius and shadow come from the file’s own values, and the controls are rebuilt from them in Georama. The patterns are cropped straight from the screens, each chosen for the job it does for the visitor. It is a selection, not the whole system.",
    ],
    foundations: {
      title: "Foundations",
      text: "Blue carries the brand, yellow marks the next step, green is kept for safety.",
      swatches: [
        { token: "blue", name: "Primary blue", hex: "#045498" },
        { token: "yellow", name: "Action yellow", hex: "#FFB100" },
        { token: "text", name: "Text", hex: "#494747" },
        { token: "black", name: "Secondary black", hex: "#363636" },
        { token: "gray", name: "Gray", hex: "#9F9F9F" },
        { token: "inactive", name: "Non-active", hex: "#EEEEEE" },
        { token: "safe", name: "Safe green", hex: "#34A853" },
        { token: "chse", name: "CHSE", hex: "#298542" },
        { token: "luxury", name: "Luxury", hex: "#7B3B3D" },
        { token: "beach", name: "Beach", hex: "#1769F1" },
        { token: "agro", name: "Agro", hex: "#3E0BA4" },
        { token: "fine", name: "Fine-dine", hex: "#FF6F19" },
        { token: "mid", name: "Mid-range", hex: "#FFB1B0" },
        { token: "disabled", name: "Disabled", hex: "#ADB3BC" },
      ] satisfies Swatch[],
      type: {
        name: "Georama",
        button: ["Add to Itinerary", "Button, SemiBold 20, tracking 2%"],
        label: ["Label", "Input label, SemiBold 16"],
        placeholder: ["Placeholder", "Placeholder, Regular 14"],
        weights: ["Regular", "Medium", "SemiBold", "Bold"],
      },
      radii: [
        { token: "6", label: "6, checkbox" },
        { token: "8", label: "8, small button" },
        { token: "10", label: "10, buttons" },
        { token: "20", label: "20, chips and cards" },
        { token: "40", label: "40, sheet top" },
        { token: "shadow", label: "Shadow 4 0 60, 30%" },
      ],
    },
    controls: {
      title: "Controls",
      text: "The small parts every screen is built from, rebuilt from those values.",
      chips: [
        { token: "chse", label: "#CHSE" },
        { token: "luxury", label: "#LUXURY" },
        { token: "beach", label: "#BEACH" },
        { token: "agro", label: "#AGRO" },
        { token: "fine", label: "#FINE-DINE" },
        { token: "mid", label: "#MID-RANGE" },
      ],
    },
    patterns: {
      title: "Patterns",
      text: "Six pieces, each chosen for the job it does for the visitor.",
      items: [
        {
          title: "Place card",
          text: "The safety score sits beside the name, so the first thing a visitor reads is whether a place is safe.",
          file: `${N}-pattern-place-card-with-safety-score`,
          alt: "Place card",
        },
        {
          title: "Safety Info",
          text: "The score, explained: CHSE status, zone, vaccinated patrons, reviews and visitor risk, then a summary for the trip.",
          file: `${N}-pattern-safety-info-score-explained`,
          alt: "Safety Info",
        },
        {
          title: "Survey question",
          text: "Safety enters the conversation early: is everyone in the party vaccinated?",
          file: `${N}-pattern-survey-question-vaccination`,
          alt: "Survey question",
        },
        {
          title: "District picker",
          text: "Photos instead of a list, and more than one district can be chosen.",
          file: `${N}-pattern-district-picker-with-photos`,
          alt: "District picker",
        },
        {
          title: "Itinerary",
          text: "A departure, a day, then places in order, each carrying its own score.",
          file: `${N}-pattern-itinerary-day-and-places`,
          alt: "Itinerary",
        },
        {
          title: "Alert",
          text: "When a place stops being safe, the visitor hears about it, right on the home screen.",
          file: `${N}-pattern-alert-on-the-home-screen`,
          alt: "Alert",
        },
      ] satisfies PatternCard[],
    },
  },
  figma: {
    title: "See it in Figma",
    // The handoff adds "The interactive prototype link will go next to it." for a placeholder that is not on the page.
    text: ["The design file holds every screen of the app."],
    button: "Open the Figma file",
  },
} as const;
