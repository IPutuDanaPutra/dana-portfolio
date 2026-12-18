import { SHOW_TESTIMONIALS, TESTIMONIALS } from "./farmacare-pages";
import { gemastikVoices } from "./gemastik-case-study";
import { samsungVoice } from "./samsung-case-study";

// The "Wall of testimonials" on the home page: every testimonial the site already shows, each as the real screenshot of
// the message. The people, roles, meta lines and English quotes are the owner's, taken from the pages that already
// carry them (Farmacare, Samsung Solve for Tomorrow, GEMASTIK); only the section's title and description are new.

export const WALL_TITLE = "Wall of testimonials";
export const WALL_DESCRIPTION = "In their own words, from the people I taught and worked with.";

export type WallShot = { webp: string; avif?: string; width: number; height: number; alt: string };

export type WallItem = {
  id: string;
  /** Its place in the grid (`.wall-grid` in globals.css): a and b share the first row (their screenshots are as tall
   *  as each other), c is tall, d and e stack beside it. */
  area: "a" | "b" | "c" | "d" | "e";
  shot: WallShot;
  /** The melt under the screenshot (docs/tools/bake-said-frost.py). */
  frost: { webp: string; avif: string };
  /** The English of what the screenshot says, when the owner gave it. */
  quote?: string;
  who: string;
  meta: string;
};

const work = (file: string, w: number, h: number, alt: string) => ({
  shot: {
    webp: `/assets/work/${file}-full.webp`,
    avif: `/assets/work/${file}-full.webp`,
    width: w,
    height: h,
    alt,
  },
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
// the shortest of the three quotes the GEMASTIK page shows (the card beside the two that stack must not outgrow them)
const raesutha = gemastikVoices.quotes[2];

export const wallItems: WallItem[] = [
  // the three Farmacare screenshots show only while the owner's consent flag is on
  ...(SHOW_TESTIMONIALS
    ? ([
        {
          id: "blueprint",
          area: "a",
          ...work(blueprint.file, blueprint.w, blueprint.h, blueprint.alt),
          who: blueprint.who,
          meta: blueprint.meta,
        },
        {
          id: "live-chat",
          area: "b",
          ...work(liveChat.file, liveChat.w, liveChat.h, liveChat.alt),
          who: liveChat.who,
          meta: liveChat.meta,
        },
        {
          id: "linkedin",
          area: "e",
          ...work(linkedin.file, linkedin.w, linkedin.h, linkedin.alt),
          who: linkedin.who,
          meta: linkedin.meta,
        },
      ] satisfies WallItem[])
    : []),
  {
    id: "gemastik",
    area: "c",
    ...mentoring(
      gemastikVoices.shot.file,
      640,
      gemastikVoices.shot.width,
      gemastikVoices.shot.height,
      gemastikVoices.shot.alt,
    ),
    quote: raesutha.text,
    who: `${raesutha.who}, ${gemastikVoices.who}`,
    meta: gemastikVoices.role,
  },
  {
    id: "samsung",
    area: "d",
    ...mentoring(
      samsungVoice.shot.file,
      848,
      samsungVoice.shot.width,
      samsungVoice.shot.height,
      samsungVoice.shot.alt,
    ),
    // no `quote`: the screenshot is already in English
    who: samsungVoice.who,
    meta: samsungVoice.role,
  },
];
