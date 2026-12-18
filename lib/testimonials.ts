import { SHOW_TESTIMONIALS, TESTIMONIALS } from "./farmacare-pages";
import { gemastikVoices } from "./gemastik-case-study";
import { samsungVoice } from "./samsung-case-study";

// The "Wall of testimonials" on the home page: every testimonial the site already shows. The people, roles, meta lines
// and English quotes are the owner's, taken from the pages that already carry them (Farmacare, Samsung Solve for
// Tomorrow, GEMASTIK); only the section's title and description are new.

export const WALL_TITLE = "Wall of testimonials";
export const WALL_DESCRIPTION = "In their own words, from the people I taught and worked with.";

export type WallShot = { webp: string; avif?: string; width: number; height: number; alt: string };
export type WallFrost = { webp: string; avif: string };

/** Where an item sits in `.wall-grid` (globals.css): f is the feature across the top, a and b share a row (their
 *  screenshots are as tall as each other), c and q share one (q stretches to c), e closes across the bottom. */
type Area = "f" | "a" | "b" | "c" | "q" | "e";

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
