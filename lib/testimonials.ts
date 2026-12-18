import { SHOW_TESTIMONIALS } from "./farmacare-pages";
import { LINKEDIN_URL } from "./site";

// The "Wall of testimonials" on the home page: one row of cards, all the same kind. Every card is the words as they were
// written, in full, typed from the message itself, nothing translated, shortened or cleaned; who wrote them, and where
// they work or what it was about; and the logos that go with it. Only the section's title and description are new copy.

export const WALL_TITLE = "Wall of testimonials";
export const WALL_DESCRIPTION = "In their own words, from the people I taught and worked with.";

/** The three kinds of message that come from the Farmacare talks (Instagram story, live chat, LinkedIn message) follow
 *  the owner's consent flag, as on the framework page. The four LinkedIn recommendations follow their own. */
export const SHOW_RECOMMENDATIONS = true;
export const RECOMMENDATIONS_HREF = `${LINKEDIN_URL}details/recommendations/`;

export type Logo = { name: string; src: string; w: number; h: number; height: 16 | 20 | 24 | 28 };

export type Voice = {
  id: string;
  /** What was written, one paragraph per line break, as typed. */
  text: string[];
  who: string;
  /** Where they work, or what it was about. */
  role: string;
  /** The writer's photo (80px, shown at 40px), or an organization's mark when the writer is not named. */
  avatar?: { src: string; round?: boolean };
  /** Without an avatar the writer's initial stands in. */
  initial?: string;
  logos: Logo[];
};

const logo = (name: string, src: string, w: number, h: number, height: Logo["height"]): Logo => ({
  name,
  src,
  w,
  h,
  height,
});
// Logos: each company's or organization's own file, self-hosted. YelloTek's is from yellotek.com, Shopee's from
// Wikimedia Commons (its official file), Unit4's from Wikidata's logo (a JPEG), Wine Adore's the one the Wine Adore
// page's cards use; shown in gray like the logo wall of the home page, in color on hover.
const L = {
  yellotek: logo("YelloTek", "/assets/testimonials/yellotek.svg", 136, 38, 20),
  wineAdore: logo("Wine Adore", "/assets/logos/wine-adore.svg", 2554, 1204, 28),
  unit4: logo("Unit4", "/assets/testimonials/unit4.webp", 768, 295, 24),
  shopee: logo("Shopee", "/assets/testimonials/shopee.svg", 264, 375, 28),
  underdogs: logo("underdogs", "/assets/logos/underdogs.svg", 148, 24, 16),
  samsung: logo(
    "Samsung Solve for Tomorrow",
    "/assets/logos/samsung-solve-for-tomorrow.svg",
    2742,
    1134,
    24,
  ),
  unair: logo("Universitas Airlangga", "/assets/logos/universitas-airlangga.webp", 112, 112, 28),
};

const face = (slug: string) => ({ src: `/assets/testimonials/${slug}.webp`, round: true });

// The four LinkedIn recommendations are typed from the owner's screenshot of them. LinkedIn cuts two of them with
// "more" in that screenshot; they are given here up to the last complete sentence, so that no sentence is cut. The
// owner can paste the rest.
const recommendations: Voice[] = [
  {
    id: "cassiel-thom",
    text: [
      "Working with Dana was a fantastic experience! He helped us design an engaging and responsive website for Azura Indonesia, a social enterprise dedicated to protecting coastlines with electrical propulsion engines. Dana has a deep and intuitive understanding of UX practices, and it’s evident that he genuinely empathizes with the user’s perspective. Most impressively, Dana maintained a “can-do” and enthusiastic approach throughout the project, keeping the process fresh and exciting at every step. I am eager to collaborate with him again on future projects!",
    ],
    who: "Cassiel Thom",
    role: "Head of Design, YelloTek",
    avatar: face("cassiel-thom"),
    logos: [L.yellotek],
  },
  {
    id: "gio-arjuna",
    text: [
      "Dana is a hard worker with out-of-the-box thinking. His art sense is vital to the running of the Media Division in Sekolah Tanpa Gedung. With his design abilities, Sekolah Tanpa Gedung was able to upload various flyers or videos on social media.",
    ],
    who: "Gio Arjuna",
    role: "Litigation Head, PT Bank Oke Indonesia Tbk",
    avatar: face("gio-arjuna"),
    logos: [],
  },
  {
    id: "bagus-merta",
    text: [
      "I’ve had the pleasure of working closely with Dana on various projects, and he’s an outstanding product designer known for his exceptional focus on crafting top-quality designs. His extensive experience and genuine care for users shine through in every project he undertakes.",
    ],
    who: "I Putu Bagus Merta Sentana",
    role: "Senior Software Engineer, Wine Adore Singapore",
    avatar: face("i-putu-bagus-merta-sentana"),
    logos: [L.wineAdore],
  },
  {
    id: "audi-pasuatmadi",
    text: [
      "I have been working with Dana Putra on various projects and competitions since 2020, and it is always a great experience to work with him. Dana is positive, enthusiastic, eager, and has a good sense of humor as a person.",
    ],
    who: "Putu Audi Pasuatmadi",
    role: "Senior Software Engineer, Unit4 · Ex-Shopee",
    avatar: face("putu-audi-pasuatmadi"),
    logos: [L.unit4, L.shopee],
  },
];

// The messages, typed from their screenshots (the case studies and the framework page still show the screenshots).
const samsung: Voice = {
  id: "samsung",
  text: [
    "thank cuu mas putu for the mentoringg and the help. Without the amazing support and help, we wouldnt make this farr. Thankk youu \u{1F438}\u{1F49A}",
  ],
  who: "A CUbots team member",
  role: "Samsung Solve for Tomorrow 2024",
  avatar: { src: "/assets/favicons/samsung.webp" },
  logos: [],
};
const dio: Voice = {
  id: "dio",
  text: [
    "masss makasih banyakkk mas danaa sumpah aku sampe bingung harus ngomong apalagi\u{1F979}\u{1F979}\u{1F979}\u{1F979}",
    "makasih banyak mass yaallah makasih banyak atas bimbingannya selama ini",
  ],
  who: "Dio",
  role: "Universitas Airlangga",
  initial: "D",
  logos: [L.unair],
};
const farmacareMessages: Voice[] = [
  {
    id: "friends-of-figma-bali",
    text: [
      "Workshopnya kurang lama tp insightful bgttt \u{1F62D}\u{1F590}️\u{1F590}️\u{1F590}️",
      "Thank you kaa @danaputra09",
    ],
    who: "An attendee",
    role: "Instagram story, Friends of Figma Bali",
    avatar: { src: "/assets/communities/fof-bali.webp" },
    logos: [],
  },
  {
    id: "handaru",
    text: [
      "wah sesi ini beneran oke banget sih. seneng bgt nemu. jadi clear skrg buat integrate workflow designing dengan ai gimana",
    ],
    who: "Handaru",
    role: "Underdogs Indonesia, live chat",
    initial: "H",
    logos: [L.underdogs],
  },
  {
    id: "kania",
    text: [
      "Hi mas Putu, thank you for accept my connection.. still rented in my mind untuk sesi Automation design system pakai claude..",
      "thank you bgt insightnya mas, makin pede aku hehehe",
    ],
    who: "Kania",
    role: "Underdogs Indonesia, LinkedIn message",
    initial: "K",
    logos: [L.underdogs],
  },
];

/** The order is an arc: a warm message, a client, the students, a colleague, a talk, a colleague, a live chat, a
 *  colleague, a LinkedIn message. */
export function voices(): Voice[] {
  const [cassiel, gio, bagus, audi] = SHOW_RECOMMENDATIONS ? recommendations : [];
  const [story, handaru, kania] = SHOW_TESTIMONIALS ? farmacareMessages : [];
  return [samsung, cassiel, dio, gio, story, bagus, handaru, audi, kania].filter((v): v is Voice =>
    Boolean(v),
  );
}

/** The type size of a card follows the length of what was written: short words are large, a long recommendation is read
 *  comfortably smaller (all cards are the same height). */
export function sizeOf(voice: Voice): "l" | "m" | "s" | "xs" {
  const n = voice.text.join(" ").length;
  return n <= 90 ? "l" : n <= 200 ? "m" : n <= 320 ? "s" : "xs";
}
