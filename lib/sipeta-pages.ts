import type { Col, Glance, Pic, Stat, Tile, TileBand } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the SIPETA page, from the owner's handoff (`SIPETA.zip`). The copy is final (verbatim, first
// person): change a string only when the owner says so. Pictures are baked by docs/tools/bake-project-images.py into
// public/assets/work/; the names say what each shows. The win is stated only as the owner's words (no placement, no year
// of the win, no ranking); the numbers are the design file's (87,000 images, MobileNetV2, offline). The accuracy values
// on the result screens (0.9472354) are demo values and the page never presents them as the model's. Do not state the
// team size. The role title ("UI/UX Design Lead") is to be confirmed: the Figma cover says Co-Founder and Chief Design
// Officer of INSPIX Technologies. No Figma or Behance link on the page.

export const SIPETA_PATH = `${WORK_PATH}/sipeta`;

const N = "sipeta";

/** The meta description (the lede is 223 characters; search results cut near 160). */
export const SIPETA_DESCRIPTION =
  "I led the UI/UX design of SIPETA, an offline app that helps farmers detect plant diseases. It won INVASI, a national science competition. 2021.";

export type Step = { n: string; label: string; file: string; alt: string };
/** `g`: the share of its row (a percentage; the thirds of the last row are 1 each). */
export type Colour = { hex: string; row: 1 | 2 | 3; g: number };

const step = (n: number, label: string): Step => ({
  n: String(n).padStart(2, "0"),
  label,
  file: `${N}-flow-${n}-${label.toLowerCase()}`,
  alt: `SIPETA screen: ${label}`,
});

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

export const SIPETA = {
  eyebrow: "INVASI · National science project competition · 2021",
  title: "SIPETA",
  lede: "SIPETA is a mobile app that uses machine learning to help farmers detect plant diseases, and it works offline. I led its UI/UX design as UI/UX Design Lead, and the project won INVASI, a national science project competition.",
  glance: [
    { label: "Role", value: "UI/UX Design Lead" },
    { label: "Year", value: "2021" },
    { label: "Competition", value: "INVASI, national" },
    { label: "Platform", value: "Mobile app" },
  ] satisfies Glance,
  hero: {
    file: `${N}-hero-splash-screen-over-dimmed-home-result-and-disease-screens`,
    w: 2000,
    h: 1570,
    caption: "SIPETA, from the splash screen to the screens behind it.",
  } satisfies Pic,
  outcome: {
    title: "Outcome",
    lead: "SIPETA won INVASI, a national science project competition.",
    text: [
      "The idea was simple and it mattered: put a plant doctor in a farmer’s pocket. A photo goes in, and the name of the disease comes out, from a model trained on 87,000 images and built to keep working with no signal in the field. My job as UI/UX Design Lead was to make that power feel effortless. I designed the identity, the colours and every screen, so a farmer could go from a leaf to an answer in a few taps, and so a jury could see the whole idea at a glance.",
    ],
    stats: [
      { n: "87,000", text: "plant disease images in the dataset" },
      { n: "MobileNetV2", text: "the architecture the model was built on", long: true },
      { n: "Offline", text: "works without a connection, in the field" },
    ] satisfies Stat[],
  },
  check: {
    title: "A check that used to need an expert",
    text: [
      "Farmers have to keep their crops free of disease. Traditionally that meant a trained expert examining the plant tissue by eye, a very difficult job. In the new normal of covid-19, SIPETA moved that first check into the farmer’s own hands, with a high-accuracy model that keeps working offline.",
    ],
  },
  designed: {
    title: "What I designed",
    text: [
      "I took SIPETA from a first petal to a finished app, so that the mark, the colours and the screens read as one product.",
    ],
    items: [
      {
        title: "Identity",
        text: "A logo of three overlapping petals, built on a construction grid, and the same mark as an app icon. Eight colours, from neon green to gold and a deep forest green, give it a voice of its own.",
      },
      {
        title: "Interface",
        text: "Home, camera, gallery, disease search and disease info, with one tab bar to move between them.",
      },
      {
        title: "Visual language",
        text: "Poppins in three weights, generous radii of 20, 45 and 100, and one green scan button that is always in reach.",
      },
    ] satisfies Col[],
  },
  journey: {
    title: "From a leaf to an answer",
    text: [
      "Five screens carry the whole journey. Aim at the leaf, confirm the photo, read the result, look up the disease and learn what it means.",
    ],
    steps: [
      step(1, "Aim"),
      step(2, "Confirm"),
      step(3, "Result"),
      step(4, "Search"),
      step(5, "Learn"),
    ] satisfies Step[],
  },
  app: {
    title: "The app, chapter by chapter",
    text: [
      "Five moments from the app. Each one starts with something a farmer would worry about, and shows how the design answers it.",
    ],
    chapters: [
      chapter(
        "Chapter 1",
        "Open the app, and pick up where you left off",
        "A farmer checks many plants and cannot hold every result in their head. The home opens on the recent detections, each with its date, an arrow to reopen it and a way to clear it. One tab bar holds five places, and the scan button sits in the middle, in green, where a thumb expects it.",
        "1-splash-and-home-with-recent-detections",
        "The splash, and the home with its recent detections.",
      ),
      chapter(
        "Chapter 2",
        "Shoot the leaf, then be sure",
        "A blurry photo wastes a check. The camera frames the leaf in a yellow target, and keeps flash, zoom and Auto close to the shutter. Before anything is analysed, one question stops a bad shot: Are you sure you want to analyze this picture? Analyze, or Retake.",
        "2-camera-target-frame-and-confirmation",
        "The camera with its target frame, and the confirmation before the analysis.",
      ),
      chapter(
        "Chapter 3",
        "Already have the photo? Start from the gallery",
        "Not every leaf is checked on the spot. A SIPETA album gathers the photos taken for the app, and the same confirmation follows: Analyze, or go Back. The path is different, and the answer is just as clear.",
        "3-gallery-album-and-confirmation",
        "The SIPETA album, and the confirmation before the analysis.",
      ),
      chapter(
        "Chapter 4",
        "The answer, in one glance",
        "The moment of truth should not need reading. The result names the disease and shows the model’s accuracy score, and it offers two ways onward: search the disease to learn more, or go back to the homepage. It looks the same whether the photo came from the camera or the gallery.",
        "4-detection-result-from-camera-and-gallery",
        "A result from the camera and a result from the gallery. The values on these screens are examples.",
      ),
      chapter(
        "Chapter 5",
        "Learn what it is and what to do",
        "A name is only the start. Search Disease lists the diseases, with a search field to find one fast and a Read more on every card. A disease page opens with its read time and an info sheet laid over the leaf, so the facts arrive without hiding what a farmer was looking at.",
        "5-search-disease-and-disease-page",
        "Search Disease, and a disease page.",
      ),
    ],
  },
  system: {
    title: "A design system, built from the screens",
    text: [
      "The file keeps its parts inside the screens, so the system is read from them. The mark, the type, the colours, the buttons, the cards and the bars are the same wherever they appear, which is what makes five screens feel like one app. What follows is taken straight from the design file.",
    ],
    foundations: {
      title: "Foundations",
      text: "Eight colours, from a neon green that says plants to a deep forest green for the ink. Taken from the colour page of the file.",
      colours: [
        { hex: "#00FF66", row: 1, g: 50 },
        { hex: "#00BA4A", row: 1, g: 29 },
        { hex: "#A0E765", row: 1, g: 21 },
        { hex: "#FFC735", row: 2, g: 65 },
        { hex: "#FFD60A", row: 2, g: 35 },
        { hex: "#000000", row: 3, g: 1 },
        { hex: "#FFFFFF", row: 3, g: 1 },
        { hex: "#27553A", row: 3, g: 1 },
      ] satisfies Colour[],
    },
    bands: [
      {
        title: "Atoms",
        text: "The smallest parts: the mark, the type and the buttons.",
        items: [
          tile(
            "atom-logo-and-app-icon",
            "Logo and app icon",
            "Three overlapping petals on a construction grid, and the same mark as an app icon.",
          ),
          tile(
            "atom-type",
            "Type",
            "Poppins in Bold, SemiBold and Medium, from 12 to 40, with tight tracking for headlines.",
          ),
          tile(
            "atom-buttons",
            "Buttons",
            "Rounded pills: a green one for the main step and a quiet one beside it.",
          ),
        ],
      },
      {
        title: "Molecules",
        text: "Atoms that work together as one unit.",
        items: [
          tile(
            "molecule-search-field-and-banner",
            "Search field and banner",
            "A light grey field, and a banner that asks for a rating in the app store.",
          ),
          tile(
            "molecule-detection-card",
            "Detection card",
            "A past detection with its photo, its date, an arrow to open it and a way to delete it.",
          ),
          tile(
            "molecule-disease-card",
            "Disease card",
            "A leaf, the disease name, and Read more to learn what it is.",
          ),
        ],
      },
      {
        title: "Organisms",
        text: "Molecules that make a complete part of a screen.",
        items: [
          tile(
            "organism-tab-bar",
            "Tab bar",
            "Five tabs, with the green scan button raised in the middle.",
          ),
          tile(
            "organism-camera-controls",
            "Camera controls",
            "Flash, zoom, Auto, Cancel, the shutter and the gallery, all within a thumb’s reach.",
          ),
          tile(
            "organism-result-sheet",
            "Result sheet",
            "The disease name and the model’s accuracy score, with two ways onward.",
          ),
        ],
      },
      {
        title: "Pages",
        text: "The parts, put together.",
        items: [
          tile(
            "page-home",
            "Home",
            "Recent detections first, with the scan button always at hand.",
          ),
          tile(
            "page-search-disease",
            "Search disease",
            "One field, then the diseases, each a tap from its story.",
          ),
          tile(
            "page-disease-info",
            "Disease info",
            "The name, the read time and an info sheet over the leaf.",
          ),
        ],
      },
    ] satisfies TileBand[],
  },
  behind: {
    title: "Behind the screens",
    text: [
      "I led the UI/UX from the first petal of the logo to the last screen, so the identity, the colours and the interface speak with one voice. The words on an early business card were Healthy Plants, Healthy World, and the app was designed to deserve them.",
    ],
  },
} as const;
