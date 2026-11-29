export type IconName = "figma" | "brain" | "file-braces" | "notebook-pen";
export type CursorIcon = "figma" | "github" | "medium";

export type Entry = {
  title: string;
  href: string;
  /** Display date and machine-readable month for <time datetime>. */
  date: string;
  dateTime: string;
  description: string;
  icon: IconName;
  cursor: { icon: CursorIcon; text: string };
};

export const experiments: Entry[] = [
  {
    title: "DESIGN.md to Figma",
    href: "https://www.figma.com/community/plugin/1673736865256019639/design-md-to-figma",
    date: "Aug 2026",
    dateTime: "2026-08",
    description:
      "Figma plugin that turns a DESIGN.md file into real Variables, Color Styles, Text Styles, and a documentation frame.",
    icon: "figma",
    cursor: { icon: "figma", text: "View on Figma" },
  },
  {
    title: "illustration-craft",
    href: "https://github.com/IPutuDanaPutra/illustration-craft",
    date: "Aug 2026",
    dateTime: "2026-08",
    description: "A guided illustration-generation skill for ChatGPT.",
    icon: "brain",
    cursor: { icon: "github", text: "View on GitHub" },
  },
  {
    title: "graphic-designer-json",
    href: "https://github.com/IPutuDanaPutra/graphic-designer-json",
    date: "Aug 2026",
    dateTime: "2026-08",
    description: "A JSON template for on-brand AI marketing designs.",
    icon: "file-braces",
    cursor: { icon: "github", text: "View on GitHub" },
  },
];

export const writings: Entry[] = [
  {
    title: "How I turned a static design system into an AI teammate",
    href: "https://medium.com/design-bootcamp/how-i-turned-a-static-design-system-into-an-ai-teammate-a1e87feb43a9",
    date: "Jul 2026",
    dateTime: "2026-07",
    description: "A solo designer turns a design system into leverage.",
    icon: "notebook-pen",
    cursor: { icon: "medium", text: "Read on Medium" },
  },
  {
    title: "Optimize your design engine: getting started with DesignOps (even as a team of one)",
    href: "https://medium.com/optimize-your-design-engine-getting-started-with-designops-even-as-a-team-of-one-2df346595471",
    date: "Apr 2025",
    dateTime: "2025-04",
    description: "A practical guide to building scalable DesignOps as a team of one.",
    icon: "notebook-pen",
    cursor: { icon: "medium", text: "Read on Medium" },
  },
];

export type TrustedOrg = { name: string; src: string; width: number; height: number };

/** Logos under "Organizations that have trusted the work", in reading order. The page lays them
 *  out on a grid of equal cells (5 columns, 3 on narrow screens) and centers each one. Display
 *  size is tuned so they carry equal optical weight (heights are multiples of 4). */
export const trusted: TrustedOrg[] = [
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
