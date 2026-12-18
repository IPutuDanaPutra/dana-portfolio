import { SHOW_TESTIMONIALS, TESTIMONIALS } from "./farmacare-pages";
import { gemastikVoices } from "./gemastik-case-study";
import { LINKEDIN_URL } from "./site";
import { samsungVoice } from "./samsung-case-study";

// The "Wall of testimonials" on the home page: every testimonial the site already shows. The people, roles, meta lines
// and English quotes are the owner's, taken from the pages that already carry them (Farmacare, Samsung Solve for
// Tomorrow, GEMASTIK); only the section's title and description are new.

export const WALL_TITLE = "Wall of testimonials";
export const WALL_DESCRIPTION = "In their own words, from the people I taught and worked with.";

export type WallShot = { webp: string; avif?: string; width: number; height: number; alt: string };
export type WallFrost = { webp: string; avif: string };

/** Where an item sits in `.wall-grid` (globals.css): f is the feature across the top, a and b share a row (their
 *  screenshots are as tall as each other), r is the list of LinkedIn recommendations, c and q share a row (q stretches
 *  to c), e closes across the bottom. */
type Area = "f" | "a" | "b" | "r" | "c" | "q" | "e";

/** A real screenshot of a message, whole, with the melt under it and who wrote it. */
export type WallShotItem = {
  kind: "shot";
  id: string;
  area: Area;
  shot: WallShot;
  /** The melt under the screenshot (docs/tools/bake-said-frost.py). */
  frost: WallFrost;
  who: string;
  meta: string;
};

/** The English of a message, set large. */
export type WallQuoteItem = {
  kind: "quote";
  id: string;
  area: Area;
  quote: string;
  who: string;
  meta: string;
};

export type WallItem = WallShotItem | WallQuoteItem;

/** The four recommendations the owner has on LinkedIn, in the writers' own words (typed from the owner's screenshot of
 *  them; the two that LinkedIn cuts with "more" are given up to their last complete sentence, `excerpt`, and the block
 *  links to the full text). They are public on the owner's profile; `SHOW_RECOMMENDATIONS` hides the block, photos
 *  included, if a writer ever asks. */
export const SHOW_RECOMMENDATIONS = true;
export const RECOMMENDATIONS_LABEL = "Recommendations on LinkedIn";
export const RECOMMENDATIONS_MORE = "Read them all on LinkedIn";
export const RECOMMENDATIONS_HREF = `${LINKEDIN_URL}details/recommendations/`;

export type Recommendation = {
  id: string;
  name: string;
  role: string;
  /** Month and year, then how they know the owner. */
  meta: string;
  text: string;
  excerpt?: boolean;
  /** The writer's LinkedIn photo (80px, shown at 40px). */
  photo: string;
};

const avatar = (slug: string) => `/assets/work/linkedin-recommendation-${slug}-avatar.webp`;

export const recommendations: Recommendation[] = [
  {
    id: "cassiel-thom",
    name: "Cassiel Thom",
    role: "Design Director",
    meta: "April 2024 · Client",
    text: "Working with Dana was a fantastic experience! He helped us design an engaging and responsive website for Azura Indonesia, a social enterprise dedicated to protecting coastlines with electrical propulsion engines. Dana has a deep and intuitive understanding of UX practices, and it\u2019s evident that he genuinely empathizes with the user\u2019s perspective. Most impressively, Dana maintained a \u201Ccan-do\u201D and enthusiastic approach throughout the project, keeping the process fresh and exciting at every step. I am eager to collaborate with him again on future projects!",
    photo: avatar("cassiel-thom"),
  },
  {
    id: "bagus",
    name: "I Putu Bagus Merta Sentana",
    role: "Software Engineer",
    meta: "March 2024 · Same team",
    text: "I\u2019ve had the pleasure of working closely with Dana on various projects, and he\u2019s an outstanding product designer known for his exceptional focus on crafting top-quality designs. His extensive experience and genuine care for users shine through in every project he undertakes.",
    excerpt: true,
    photo: avatar("i-putu-bagus-merta-sentana"),
  },
  {
    id: "gio",
    name: "Gio Arjuna",
    role: "Litigation Head | Advocate",
    meta: "November 2021 · Same team",
    text: "Dana is a hard worker with out-of-the-box thinking. His art sense is vital to the running of the Media Division in Sekolah Tanpa Gedung. With his design abilities, Sekolah Tanpa Gedung was able to upload various flyers or videos on social media.",
    photo: avatar("gio-arjuna"),
  },
  {
    id: "audi",
    name: "Putu Audi Pasuatmadi",
    role: "Senior Software Engineer",
    meta: "September 2021 · Same team",
    text: "I have been working with Dana Putra on various projects and competitions since 2020, and it is always a great experience to work with him. Dana is positive, enthusiastic, eager, and has a good sense of humor as a person.",
    excerpt: true,
    photo: avatar("putu-audi-pasuatmadi"),
  },
];

const work = (file: string, w: number, h: number, alt: string) => ({
  // the Farmacare screenshots are baked as one WebP only
  shot: { webp: `/assets/work/${file}-full.webp`, width: w, height: h, alt },
  frost: {
    webp: `/assets/work/${file}-frost-fluid.webp`,
    avif: `/assets/work/${file}-frost-fluid.avif`,
  },
});
const mentoring = (file: string, width: number, w: number, h: number, alt: string) => ({
  shot: {
    webp: `/assets/mentoring/${file}-${width}.webp`,
    avif: `/assets/mentoring/${file}-${width}.avif`,
    width: w,
    height: h,
    alt,
  },
  frost: {
    webp: `/assets/mentoring/${file}-frost-fluid.webp`,
    avif: `/assets/mentoring/${file}-frost-fluid.avif`,
  },
});

const [blueprint, liveChat, linkedin] = TESTIMONIALS;
// the shortest of the three quotes the GEMASTIK page shows
const raesutha = gemastikVoices.quotes[2];
const gemastik = mentoring(
  gemastikVoices.shot.file,
  640,
  gemastikVoices.shot.width,
  gemastikVoices.shot.height,
  gemastikVoices.shot.alt,
);

export const wallItems: WallItem[] = [
  // the owner's own English, set large (its screenshot is already English, so it would only say the same twice, and
  // stays on the Samsung page)
  {
    kind: "quote",
    id: "samsung",
    area: "f",
    quote: samsungVoice.text,
    who: samsungVoice.who,
    meta: samsungVoice.role,
  },
  // the three Farmacare screenshots show only while the owner's consent flag is on
  ...(SHOW_TESTIMONIALS
    ? ([
        {
          kind: "shot",
          id: "blueprint",
          area: "a",
          ...work(blueprint.file, blueprint.w, blueprint.h, blueprint.alt),
          who: blueprint.who,
          meta: blueprint.meta,
        },
        {
          kind: "shot",
          id: "live-chat",
          area: "b",
          ...work(liveChat.file, liveChat.w, liveChat.h, liveChat.alt),
          who: liveChat.who,
          meta: liveChat.meta,
        },
      ] satisfies WallShotItem[])
    : []),
  {
    kind: "shot",
    id: "gemastik",
    area: "c",
    ...gemastik,
    who: gemastikVoices.who,
    meta: gemastikVoices.role,
  },
  {
    kind: "quote",
    id: "gemastik-quote",
    area: "q",
    quote: raesutha.text,
    who: raesutha.who,
    meta: gemastikVoices.role,
  },
  ...(SHOW_TESTIMONIALS
    ? ([
        {
          kind: "shot",
          id: "linkedin",
          area: "e",
          ...work(linkedin.file, linkedin.w, linkedin.h, linkedin.alt),
          who: linkedin.who,
          meta: linkedin.meta,
        },
      ] satisfies WallShotItem[])
    : []),
];
