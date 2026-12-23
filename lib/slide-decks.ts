import { SITE_URL } from "./site";

// The "Slide decks" section of the home page and the page of each deck (/slides/<slug>). Copy and per-slide
// alt text are the owner's package, final: do not reword. Newest first, which is the order on the home page.

export const SLIDES_TITLE = "Slide decks";
export const SLIDES_DESCRIPTION = "Talks I shared publicly, readable slide by slide.";
export const SLIDES_PATH = "/slides";

export type SlideDeck = {
  slug: string;
  title: string;
  /** The event (JSON-LD; the page's eyebrow spells it out). */
  event: string;
  /** The line above the page's H1: event, venue (if any), month, setting. */
  eyebrow: string;
  /** Day of the talk (YYYY-MM-DD); the page shows month and year only. */
  date: string;
  /** The card's sentence, also the meta description. */
  sentence: string;
  lede: string;
  about: string;
  linkedin: string;
  /** Where it took place, or null for an online session. */
  place: string | null;
  /** The organizations the "About this session" text names, for JSON-LD. */
  mentions: string[];
  /** One entry per slide: its alt text, also the screen reader announcement. */
  alts: string[];
};

/** The organizations the "About this session" sentence names, with the link each one gets (the same sites and
 *  favicons as the home page's logo walls; ADPList Bali Chapter is its Instagram, as on the communities row). One
 *  without an entry stays plain text. */
export const deckOrgs: Record<string, { href: string; icon: string } | undefined> = {
  "underdogs class": { href: "https://underdogs.global/", icon: "/assets/favicons/underdogs.webp" },
  "ADPList Bali Chapter": {
    href: "https://www.instagram.com/adplist.bali/",
    icon: "/assets/favicons/adplist.webp",
  },
  "Build Club": { href: "https://buildclub.ai/", icon: "/assets/favicons/build-club.webp" },
  "Garuda Spark Innovation Hub": {
    href: "https://garudaspark.id/",
    icon: "/assets/favicons/garuda-spark.webp",
  },
  "Learnly Society": {
    href: "https://learnlysociety.com/",
    icon: "/assets/favicons/learnly-society.webp",
  },
  // Instagram, like the other organizations that have no site of their own on the home page
  "Stellar Insights Learning Club": {
    href: "https://www.instagram.com/stellarinsightsid/",
    icon: "/assets/favicons/instagram.webp",
  },
};

export const slideDecks: SlideDeck[] = [
  {
    slug: "orchestrating-ai-to-build-products-faster",
    title: "Orchestrating AI to Build Products Faster",
    event: "underdogs class",
    eyebrow: "underdogs class · April 2026 · Online",
    date: "2026-04-21",
    sentence: "Shared context and reusable skills, from brief to working interface.",
    lede: "Treat AI like a director would: set the context once, then keep every prompt short.",
    about:
      "478 people registered for this free online session. Hosted by underdogs class, with Garuda Spark Innovation Hub, ADPList Bali Chapter and Build Club.",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7454399620857692160/",
    place: null,
    mentions: [
      "underdogs class",
      "Garuda Spark Innovation Hub",
      "ADPList Bali Chapter",
      "Build Club",
    ],
    alts: [
      "Cover. Orchestrating AI to Build Products Faster. Dana Putra, Product Designer and Design System Architect at Farmacare. underdogs. class, April 21st 2026.",
      "The tool didn't change, the way I orchestrated it did. Before: idea, brief, design, dev, ship, weeks of handoffs. After: idea, context, output, iterate, hours. The shift: I stopped using AI as an assistant and started directing it.",
      "The bottleneck isn't your ability, it's the handoff. For designers, founders and PMs, ideas wait for someone else to build them. AI collapses the handoff entirely.",
      "What you'll walk away with: prompt craft, AI-accelerated design and dev, idea to output, and practical workflows.",
      "Most people prompt, the best builders orchestrate. Three levels of AI usage: reactive (assistant mode), directive (brief mode), orchestrative (director mode, with intent, context, constraint and format).",
      "The system: three things that work together. Agentic Skills, Shared Context, and the ICCF framework.",
      "Agentic Skills. One .md file that teaches AI your rules once, applied every session. Shows an example skill file and how to invoke it from Claude Code with a slash command.",
      "The ICCF framework: Intent, Context, Constraint, Format. Used twice, once to build your Skills and once to write your prompt.",
      "Moment 1, using ICCF to build your Skills. Context, constraint and format are encoded once into a skill file. Intent is not, because it changes with every prompt.",
      "Moment 2, writing the prompt. With Skills loaded you only write intent, plus any situational detail. Compared with repeating all four ICCF layers each time.",
      "The difference shared context makes. Without it, output is generic. With it, output is on-brand from the first generation. Sources can be a design system, Figma docs, brand guidelines, a codebase, a style guide or a template.",
      "Brief to structured prompt. Raw brief, extract intent, load context, constraint and format from the skill, run it. Shows an example prompt in Claude Code.",
      "Context injection. Claude Code reads the skill and the design system package, so the first generation uses the correct tokens, spacing and components.",
      "Generate, review, iterate. You're not a user of AI, you're a director. Review structure, give targeted feedback, control scope, and keep the final review for yourself.",
      "From brief to working interface in one session. The workflow applied, with a time comparison: traditional process 2 to 4 days, this workflow about 45 minutes.",
      "Closing slide. Now everyone can build. Matur suksma! Dana.",
    ],
  },
  {
    slug: "genius-needs-a-brief",
    title: "Genius Needs a Brief",
    event: "The Art of Prompting",
    eyebrow: "The Art of Prompting · Outpost Ubud · September 2025",
    date: "2025-09-27",
    sentence: "Understand how AI works. Then brief it with sources of truth.",
    lede: "Making AI your controlled engineering partner: how it works, and what to say so it delivers.",
    about:
      "89 people registered for this session at Outpost Ubud. Hosted by Learnly Society and Stellar Insights Learning Club, with ADPList Bali Chapter and Build Club.",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7381563560746946560/",
    place: "Outpost Ubud",
    mentions: [
      "Learnly Society",
      "Stellar Insights Learning Club",
      "ADPList Bali Chapter",
      "Build Club",
    ],
    alts: [
      "Cover. Genius Needs a Brief: Making AI Your Controlled Engineering Partner. Dana Putra, Product Designer at Farmacare. Outpost Ubud, September 27th 2025.",
      "Agenda. One: meet your partner, how AI actually works. Two: say it so it ships, what to say so AI delivers.",
      "Meet your partner. Think of AI as a super-fast pattern recognizer that predicts what is likely to come next rather than knowing like a person does. It shines when we narrow scope and give structure.",
      "Analogy: a seasoned chef who has tasted the world can whip up a dish that fits the vibe from a few ingredients and a style.",
      "AI is pattern-finding autocomplete on steroids. It learns from examples, predicts what fits next, and shines when we narrow scope and give structure.",
      "Your partner is brilliant but literal and eager to generalize. Your prompt is a design brief: a fuzzy brief gives an off-target draft, a crisp one with goals, constraints, examples and acceptance criteria gives on-spec results.",
      "Sticky-note trick. Imagine your prompt as a whiteboard with color-coded notes: goal, user and context, steps and method, output format, quality checks.",
      "Why structure helps. Reduces guesswork, so fewer hallucinations. Increases consistency, so repeatable outputs. Saves tokens and time through clearer constraints. Makes review easier with checklists and formats.",
      "Secret weapon: Source of Truth. Section divider with abstract shapes.",
      "Source of truth. The official version you want the AI to obey, such as brand guidelines, API schemas, price lists, research insights or legal copy. You surface it so the model stops guessing.",
      "Source of truth case: design generation. Brand kit, component library and UX rules, with a concrete landing page example. The result is screens composed from your tokens and components.",
      "Source of truth case: app building. API schema, data model and business rules, with an Orders dashboard example. The result is fewer phantom fields, correct auth checks and realistic error handling.",
      "Do research insights count as sources of truth?",
      "Research insights can be a source of truth, but only when stable, evidenced and actionable. The three checks: synthesized and stable, evidence-backed, actionable.",
      "Tools introduction: Prompt Cowboy and OpenAI Prompt Optimizer.",
      "Prompt Cowboy. An online prompt generator and optimizer that turns rough ideas into structured, detailed prompts and supports multiple LLMs.",
      "OpenAI Prompt Optimizer. Built into the OpenAI Playground, it fixes contradictions, clarifies formats and suggests edits you can preview and apply.",
      "Closing slide. Now everyone can build better prompts. Matur suksma! Dana.",
    ],
  },
];

// Files are public/assets/slides/<slug>/<slug>-<kind>: stage image 1600x900, thumbnail 320x180, cover 960x540,
// Open Graph 1200x630, and the original PDF.
type Slug = Pick<SlideDeck, "slug">;
const file = (deck: Slug, name: string) => `/assets/slides/${deck.slug}/${deck.slug}-${name}`;
const nn = (n: number) => String(n).padStart(2, "0");
export const deckPath = (deck: Slug) => `${SLIDES_PATH}/${deck.slug}`;
export const deckUrl = (deck: Slug) => `${SITE_URL}${deckPath(deck)}`;
export const deckCover = (deck: Slug) => file(deck, "cover-960.webp");
/** The card's cover (the first slide, 16:9, 480, 640 and 960 wide) and the melt under it, both baked by
 *  docs/tools/bake-work-cards.py (`--over 0 --no-upscale --out public/assets/slides/<slug>`): the same card as the
 *  work cards, so the slide stays readable to its last row. */
export const deckCardCover = (deck: Slug, width: 480 | 640 | 960, ext: "avif" | "webp") =>
  file(deck, `cover-16x9-${width}.${ext}`);
export const deckCardFrost = (deck: Slug, ext: "avif" | "webp") =>
  file(deck, `frost-fluid-16x9.${ext}`);
export const deckOg = (deck: Slug) => file(deck, "og-1200x630.jpg");
export const deckPdf = (deck: Slug) => `/assets/slides/${deck.slug}/${deck.slug}.pdf`;
export const slideImage = (deck: Slug, n: number) => file(deck, `slide-${nn(n)}-1600.webp`);
export const slideThumb = (deck: Slug, n: number) => file(deck, `slide-${nn(n)}-320.webp`);

export const findDeck = (slug: string) => slideDecks.find((deck) => deck.slug === slug);

/** "April 2026" for "2026-04-21". */
export const deckMonth = (deck: SlideDeck) =>
  new Date(`${deck.date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
