import { SHOW_TESTIMONIALS, TESTIMONIALS } from "./farmacare-pages";
import { gemastikVoices } from "./gemastik-case-study";
import { samsungVoice } from "./samsung-case-study";

// The "Wall of testimonials" on the home page: cards drifting sideways at the pace of the poster strip. A message that
// exists as a screenshot is the screenshot, whole, on a calm matte; the LinkedIn recommendations are the words as they
// were written, in full, typed from the owner's screenshot (which is not used). Only the section's title and description
// are new copy.

export const WALL_TITLE = "Wall of testimonials";
export const WALL_DESCRIPTION = "In their own words, from the people I taught and worked with.";

/** The four LinkedIn recommendations and Kania's LinkedIn message are typed text. The Farmacare talks' messages (story,
 *  live chat, Kania) follow the owner's consent flag, as on the framework page. */
export const SHOW_RECOMMENDATIONS = true;

export type Shot = { webp: string; avif?: string; width: number; height: number; alt: string };

/** `shot`: the screenshot of a message. `text`: the words as typed. Both end in who wrote it and what it was about. */
export type Testimonial =
  | { kind: "shot"; id: string; shot: Shot; who: string; role?: string }
  | {
      kind: "text";
      id: string;
      /** One paragraph per line break, as written. */
      text: string[];
      who: string;
      role: string;
      /** The writer's photo (80px, shown at 40px). */
      face: string;
    };

const face = (slug: string) => `/assets/testimonials/${slug}.webp`;

// The LinkedIn recommendations, in full: Cassiel's, Gio's and the start of Bagus's and Audi's typed from the owner's
// screenshot, and the rest of those two pasted by the owner (typos such as "posses" are the writer's own).
const recommendations: Testimonial[] = [
  {
    kind: "text",
    id: "cassiel-thom",
    text: [
      "Working with Dana was a fantastic experience! He helped us design an engaging and responsive website for Azura Indonesia, a social enterprise dedicated to protecting coastlines with electrical propulsion engines. Dana has a deep and intuitive understanding of UX practices, and it’s evident that he genuinely empathizes with the user’s perspective. Most impressively, Dana maintained a “can-do” and enthusiastic approach throughout the project, keeping the process fresh and exciting at every step. I am eager to collaborate with him again on future projects!",
    ],
    who: "Cassiel Thom",
    role: "Head of Design, YelloTek",
    face: face("cassiel-thom"),
  },
  {
    kind: "text",
    id: "gio-arjuna",
    text: [
      "Dana is a hard worker with out-of-the-box thinking. His art sense is vital to the running of the Media Division in Sekolah Tanpa Gedung. With his design abilities, Sekolah Tanpa Gedung was able to upload various flyers or videos on social media.",
    ],
    who: "Gio Arjuna",
    // non-breaking spaces keep the company name whole when the line wraps after the comma
    role: "Litigation Head, PT\u00A0Bank\u00A0Oke\u00A0Indonesia\u00A0Tbk",
    face: face("gio-arjuna"),
  },
  {
    kind: "text",
    id: "bagus-merta",
    text: [
      "I\u2019ve had the pleasure of working closely with Dana on various projects, and he\u2019s an outstanding product designer known for his exceptional focus on crafting top-quality designs. His extensive experience and genuine care for users shine through in every project he undertakes. Dana possesses a rare talent for seamlessly blending functionality and aesthetics, resulting in products that not only address user pain points but also captivate with their design. His dedication to creating meaningful user experiences sets him apart in the field of product design.",
      "I highly recommend Dana for his outstanding ability to transform concepts into visually compelling and user-friendly products.",
    ],
    who: "I Putu Bagus Merta Sentana",
    role: "Senior Software Engineer, Wine\u00A0Adore\u00A0Singapore",
    face: face("i-putu-bagus-merta-sentana"),
  },
  {
    kind: "text",
    id: "audi-pasuatmadi",
    text: [
      "I have been working with Dana Putra on various projects and competitions since 2020, and it is always a great experience to work with him. Dana is positive, enthusiastic, eager, and has a good sense of humor as a person. As a professional, he posses a great skill in UI/UX in which he studied and created design systems, design philosophies, and other UI/UX aspects. Other than that, his design is also realistic for the engineering team to follow. It has been an honor to work with him.",
    ],
    who: "Putu Audi Pasuatmadi",
    role: "Senior Software Engineer, Unit4 · Ex-Shopee",
    face: face("putu-audi-pasuatmadi"),
  },
];

const [blueprint, liveChat] = TESTIMONIALS;
const mentoring = (file: string, width: number) => ({
  webp: `/assets/mentoring/${file}-${width}.webp`,
  avif: `/assets/mentoring/${file}-${width}.avif`,
});

const samsung: Testimonial = {
  kind: "shot",
  id: "samsung",
  shot: {
    ...mentoring(samsungVoice.shot.file, 848),
    width: samsungVoice.shot.width,
    height: samsungVoice.shot.height,
    alt: samsungVoice.shot.alt,
  },
  who: "A CUbots team member",
  role: samsungVoice.role,
};
const gemastik: Testimonial = {
  kind: "shot",
  id: "gemastik",
  shot: {
    ...mentoring(gemastikVoices.shot.file, 640),
    width: gemastikVoices.shot.width,
    height: gemastikVoices.shot.height,
    alt: gemastikVoices.shot.alt,
  },
  who: gemastikVoices.who,
  role: "Airlangga\u00A0University, Surabaya", // the Wall's own wording; the case study page keeps "Universitas Airlangga"
};
// The Farmacare screenshots are baked as one WebP each.
const story: Testimonial = {
  kind: "shot",
  id: "friends-of-figma-bali",
  shot: {
    webp: `/assets/work/${blueprint.file}-full.webp`,
    width: blueprint.w,
    height: blueprint.h,
    alt: blueprint.alt,
  },
  who: "An attendee",
  role: "Friends of Figma Bali",
};
const chat: Testimonial = {
  kind: "shot",
  id: "underdogs-live-chat",
  shot: {
    webp: `/assets/work/${liveChat.file}-full.webp`,
    width: liveChat.w,
    height: liveChat.h,
    alt: liveChat.alt,
  },
  who: "Various event participants",
  role: "Underdogs Indonesia",
};
// Kania's LinkedIn message, typed like the recommendations; her photo is cropped from the screenshot of that message (her
// LinkedIn profile needs a sign-in), so the owner may replace it with the one from her profile.
const kania: Testimonial = {
  kind: "text",
  id: "kania",
  text: [
    "Hi mas Putu, thank you for accept my connection.. still rented in my mind untuk sesi Automation design system pakai claude..",
    "thank you bgt insightnya mas, makin pede aku hehehe",
  ],
  who: "Kania Benada Septiani",
  role: "UI/UX Designer, Vallidge\u00A0Consulting",
  face: face("kania-benada-septiani"),
};

/** Screenshots and typed words alternate, so the strip never shows two of a kind side by side. */
export function testimonials(): Testimonial[] {
  const [cassiel, gio, bagus, audi] = SHOW_RECOMMENDATIONS ? recommendations : [];
  const [s1, s2, k] = SHOW_TESTIMONIALS ? [story, chat, kania] : [];
  return [samsung, cassiel, gemastik, gio, s1, bagus, s2, audi, k].filter((t): t is Testimonial =>
    Boolean(t),
  );
}

/** Typed cards use two type sizes only: short words (Gio's, Kania's) are `l`, large; the recommendations are `m` (16px,
 *  460px wide) and, for the very longest, `xl` (16px, 540px wide: a wider card, not smaller type). */
export function sizeOf(words: string[]): "l" | "m" | "xl" {
  const n = words.join(" ").length;
  return n <= 300 ? "l" : n <= 600 ? "m" : "xl";
}

/** A screenshot card's width follows its shape. */
export function shapeOf(shot: Shot): "portrait" | "wide" {
  return shot.width / shot.height > 1.5 ? "wide" : "portrait";
}
