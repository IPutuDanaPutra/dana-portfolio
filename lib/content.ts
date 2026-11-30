type Photo = { src: string; width: number; height: number };

/** A linked piece of work shown as a row: a Lucide glyph or a profile photo, title and a one-line
 *  description. `cursor` is the label on the hover pill. */
export type Work = {
  title: string;
  href: string;
  description: string;
  cursor: string;
} & (
  | { icon: "component" | "wand-sparkles" | "file-braces" | "bot" | "cog"; photo?: never }
  | { photo: Photo; icon?: never }
);

export const experiments: Work[] = [
  {
    title: "DESIGN.md to Figma",
    href: "https://www.figma.com/community/plugin/1673736865256019639/design-md-to-figma",
    description: "DESIGN.md in, Figma foundation out.",
    icon: "component",
    cursor: "View on Figma",
  },
  {
    title: "illustration-craft",
    href: "https://github.com/IPutuDanaPutra/illustration-craft",
    description: "Guided illustration, inside ChatGPT.",
    icon: "wand-sparkles",
    cursor: "View on GitHub",
  },
  {
    title: "graphic-designer-json",
    href: "https://github.com/IPutuDanaPutra/graphic-designer-json",
    description: "On-brand AI marketing design, in JSON.",
    icon: "file-braces",
    cursor: "View on GitHub",
  },
];

export const writings: Work[] = [
  {
    title: "How I turned a static design system into an AI teammate",
    href: "https://medium.com/design-bootcamp/how-i-turned-a-static-design-system-into-an-ai-teammate-a1e87feb43a9",
    description: "A solo designer, a design system, and the leverage between them.",
    icon: "bot",
    cursor: "Read on Medium",
  },
  {
    title: "Optimize your design engine: getting started with DesignOps (even as a team of one)",
    href: "https://medium.com/optimize-your-design-engine-getting-started-with-designops-even-as-a-team-of-one-2df346595471",
    description: "A practical start to scalable DesignOps.",
    icon: "cog",
    cursor: "Read on Medium",
  },
];

export type OrgLogo = { name: string; src: string; width: number; height: number };

/** Logos under "Organizations that have trusted the work", in reading order. The page lays them
 *  out on a grid of equal cells (5 columns, 3 on narrow screens) and centers each one. Display
 *  size is tuned so they carry equal optical weight (heights are multiples of 4). */
export const trusted: OrgLogo[] = [
  { name: "Bank Indonesia", src: "/assets/logos/bank-indonesia.svg", width: 113, height: 20 },
  { name: "Bank BRI", src: "/assets/logos/bank-bri.svg", width: 64, height: 24 },
  { name: "BINUS Creates", src: "/assets/logos/binus-creates.svg", width: 59, height: 40 },
  {
    name: "Apple Professional Learning Specialist",
    src: "/assets/logos/apple-professional-learning-specialist.svg",
    width: 90,
    height: 32,
  },
  {
    name: "Samsung Solve for Tomorrow",
    src: "/assets/logos/samsung-solve-for-tomorrow.svg",
    width: 87,
    height: 36,
  },
  { name: "KAI Wisata", src: "/assets/logos/kai-wisata.svg", width: 67, height: 32 },
  { name: "MediBuddy", src: "/assets/logos/medibuddy.svg", width: 107, height: 20 },
  { name: "EASY7 Science", src: "/assets/logos/easy7-science.svg", width: 83, height: 36 },
  { name: "Karwa", src: "/assets/logos/karwa.svg", width: 89, height: 32 },
  { name: "Wine Adore", src: "/assets/logos/wine-adore.svg", width: 76, height: 36 },
  { name: "Farmacare", src: "/assets/logos/farmacare.svg", width: 102, height: 16 },
  {
    name: "Kementerian Perindustrian Republik Indonesia",
    src: "/assets/logos/kemenperin.svg",
    width: 107,
    height: 32,
  },
  { name: "Binar Academy", src: "/assets/logos/binar.svg", width: 91, height: 24 },
  { name: "Underdogs Korea", src: "/assets/logos/underdogs.svg", width: 98, height: 16 },
  { name: "Uxcel", src: "/assets/logos/uxcel.svg", width: 75, height: 28 },
];

export const communities: Work[] = [
  {
    title: "ADPList Chapter Bali",
    href: "https://www.instagram.com/adplist.bali/",
    description: "Mentorship made open to everyone in Bali.",
    photo: { src: "/assets/communities/adplist-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
  {
    title: "Friends of Figma Bali",
    href: "https://www.instagram.com/fofbali/",
    description: "Bringing Bali's designers closer to Figma's global network.",
    photo: { src: "/assets/communities/fof-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
  {
    title: "Swift Developer Community Bali",
    href: "https://www.instagram.com/helloswiftbali/",
    description: "A home for Swift developers in Bali, part of the global Swift movement.",
    photo: { src: "/assets/communities/swift-bali.webp", width: 150, height: 150 },
    cursor: "See social media page",
  },
];

/** Intro line and logos under the communities rows. They use the logo-wall cells: one row of five from
 *  36rem, three over two (the last row centered) below. Heights are multiples of 4. Build Club's mark is a
 *  raster tile, Telkom AI CoE's is the white lockup from its site recolored to ink (3 to 4x density WebP). */
export const COLLABORATION =
  "Already collaborating with communities and organizations across Indonesia and abroad, to create impact together.";

export const collaborators: OrgLogo[] = [
  { name: "Fusecon Asia", src: "/assets/logos/fusecon-asia.svg", width: 106, height: 16 },
  { name: "Build Club AI", src: "/assets/logos/build-club-ai.webp", width: 42, height: 40 },
  {
    name: "Telkom AI Center of Excellence",
    src: "/assets/logos/telkom-ai-center-of-excellence.webp",
    width: 85,
    height: 36,
  },
  {
    name: "Service Design Indonesia",
    src: "/assets/logos/service-design-indonesia.svg",
    width: 36,
    height: 44,
  },
  {
    name: "Indonesia Design Research",
    src: "/assets/logos/indonesia-design-research.svg",
    width: 84,
    height: 36,
  },
];
