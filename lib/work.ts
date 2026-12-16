import { SITE_URL } from "./site";

// The "Selected work" section of the home page and the /work page, from the owner's handoff package of
// 2026-12-16 (copy and structure final). THE PROJECTS BELOW ARE PLACEHOLDERS: the owner will supply the real
// list, and every project is unpublished, so nothing of this section shows on the live site. To see it locally
// run the build with WORK_PREVIEW=1 (publishes every project for that build only).

export const WORK_TITLE = "Selected work";
export const WORK_DESCRIPTION = "Products and systems built for real use.";
export const WORK_PATH = "/work";
export const WORK_PAGE_TITLE = "Products and systems";
export const WORK_LEDE =
  "A selection of projects across product design and design systems. Each starts with a real problem and ends with the result.";
export const WORK_META_TITLE = "Products and systems | I Putu Dana Putra";
export const WORK_CLOSING = {
  title: "Have a project in mind?",
  sub: "I would be glad to hear about it.",
  button: "Get in touch",
};

/** `case`: a project page at /work/<slug> (not built yet, so keep it unpublished); `image`: opens the viewer;
 *  `ext`: Behance, in a new tab. */
export type WorkKind = "case" | "image" | "ext";

export type WorkImage = { src: string; alt: string; caption: string };

export type WorkProject = {
  slug: string;
  title: string;
  kind: WorkKind;
  /** `wide` spans both columns of /work; keep `half` tiles in pairs between wides so every row is full. */
  layout: "wide" | "half";
  published: boolean;
  /** File stem of its baked pictures in public/assets/work/ (see docs/tools/bake-work-cards.py). */
  art: string;
  /** 1 is the wide card on the home page, 2 and 3 the half cards (needs `sentence`; `case` or `ext` only). */
  featured?: 1 | 2 | 3;
  /** One plain sentence about the outcome, no numbers unless cleared. */
  sentence?: string;
  /** For `case` and `ext`. */
  href?: string;
  /** For `image`: the originals (webp, 2400px on the long edge at most). */
  images?: WorkImage[];
};

const sentence = "One sentence on the outcome.";
const viewerImages: WorkImage[] = [1, 2, 3].map((n) => ({
  src: "/assets/work/placeholder-viewer-image-1600.webp",
  alt: "Placeholder for an image from the project.",
  caption: `One line of context for image ${n}.`,
}));
const placeholder = { title: "Project title", published: false } as const;

export const workProjects: WorkProject[] = [
  {
    ...placeholder,
    slug: "project-01",
    kind: "case",
    layout: "wide",
    art: "placeholder-a",
    featured: 1,
    sentence,
    href: "/work/project-01",
  },
  {
    ...placeholder,
    slug: "project-02",
    kind: "case",
    layout: "half",
    art: "placeholder-b",
    featured: 2,
    sentence,
    href: "/work/project-02",
  },
  {
    ...placeholder,
    slug: "project-03",
    kind: "image",
    layout: "half",
    art: "placeholder-a",
    images: viewerImages,
  },
  {
    ...placeholder,
    slug: "project-04",
    kind: "ext",
    layout: "half",
    art: "placeholder-b",
    href: "https://www.behance.net/REPLACE_WITH_PROJECT_URL",
  },
  {
    ...placeholder,
    slug: "project-05",
    kind: "image",
    layout: "half",
    art: "placeholder-a",
    images: viewerImages,
  },
  {
    ...placeholder,
    slug: "project-06",
    kind: "case",
    layout: "wide",
    art: "placeholder-b",
    featured: 3,
    sentence,
    href: "/work/project-06",
  },
  {
    ...placeholder,
    slug: "project-07",
    kind: "image",
    layout: "half",
    art: "placeholder-a",
    images: viewerImages,
  },
  {
    ...placeholder,
    slug: "project-08",
    kind: "image",
    layout: "half",
    art: "placeholder-b",
    images: viewerImages,
  },
  {
    ...placeholder,
    slug: "project-09",
    kind: "case",
    layout: "half",
    art: "placeholder-a",
    href: "/work/project-09",
  },
  {
    ...placeholder,
    slug: "project-10",
    kind: "image",
    layout: "half",
    art: "placeholder-b",
    images: viewerImages,
  },
];

// WORK_PREVIEW=1 publishes everything for a local look; it is never set on Vercel.
const preview = process.env.WORK_PREVIEW === "1";

/** The projects a visitor may see, in gallery order. */
export const publishedWork = (): WorkProject[] =>
  workProjects.filter((p) => p.published || preview);

/** The three home cards (wide, half, half), or none: fewer than three featured projects hides the section. */
export function featuredWork(): WorkProject[] {
  const cards = publishedWork()
    .filter((p) => p.featured && p.sentence && p.kind !== "image")
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
  return cards.length >= 3 ? cards.slice(0, 3) : [];
}

/** Where a tile leads: the page, Behance, or the viewer (a link to this page that opens it). */
export const workHref = (p: WorkProject) =>
  p.kind === "image" ? `${WORK_PATH}?project=${p.slug}&image=1` : (p.href ?? WORK_PATH);
export const workUrl = (p: WorkProject) =>
  p.kind === "ext" ? (p.href ?? "") : `${SITE_URL}${workHref(p)}`;

// Pictures are public/assets/work/<art>-<kind>-<ratio>-<width>.(avif|webp), baked from the cover exports by
// docs/tools/bake-work-cards.py: the 16:9 cover (home cards and wide tiles), the 16:10 one (half tiles), and the
// thin frosted band under each (stretched to the card's width).
export type Ratio = "16x9" | "16x10";
export const COVER_WIDTHS: Record<Ratio, readonly number[]> = {
  "16x9": [480, 960, 1920],
  "16x10": [480, 960, 1200],
};
const file = (art: string, name: string) => `/assets/work/${art}-${name}`;
export const workCoverSet = (art: string, ratio: Ratio, ext: "avif" | "webp") =>
  COVER_WIDTHS[ratio].map((w) => `${file(art, `cover-${ratio}-${w}`)}.${ext} ${w}w`).join(", ");
export const workCover = (art: string, ratio: Ratio) =>
  `${file(art, `cover-${ratio}-${COVER_WIDTHS[ratio][1]}`)}.webp`;
export const workFrost = (art: string, ratio: Ratio, ext: "avif" | "webp") =>
  `${file(art, `frost-${ratio}`)}.${ext}`;
