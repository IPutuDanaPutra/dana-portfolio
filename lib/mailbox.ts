import { SEASON } from "./season";

/** The letters of the mailbox (components/mailbox). To send a new one: add an entry with its own `id` (the read and
 *  hidden marks are kept per id, so everyone gets it unread) and name it in ACTIVE_LETTER. Plain text, each part at
 *  least one paragraph and about as long as these, so it still fits a small phone. The postmark has its own
 *  date: docs/tools/bake-postmark.mjs. */
export type Letter = {
  id: string;
  /** The outside of the box: snow and garlands, or the plain metal. */
  theme: "christmas" | "base";
  label: string;
  date: string;
  greeting: string;
  top: string[];
  middle: string[];
  bottom: string[];
  signoff: string;
};

const letters = {
  holiday: {
    id: "holiday-2027",
    theme: "christmas",
    label: "Holiday letter",
    date: "Bali, December 2026",
    greeting: "Dear you,",
    top: [
      "As 2026 comes to a close, I’ve been thinking about the people I’ve met, the conversations I’ve had, and the little moments that made this year so meaningful.",
    ],
    middle: [
      "And somehow, here you are, taking a little moment to visit my corner of the internet.",
      "Thank you for being here.",
      "I hope 2027 brings you the courage to begin something new, the kindness to be patient with yourself, and wonderful people to share the journey with.",
    ],
    bottom: [
      "Wherever life takes you, I hope you find plenty of reasons to smile along the way.",
      "Merry Christmas and Happy New Year.",
    ],
    signoff: "With warmth,",
  },
  portfolio: {
    id: "portfolio-2026",
    theme: "base",
    label: "Portfolio update",
    date: "Bali, December 2026",
    greeting: "Hi there,",
    top: [
      "Welcome to the new danaputra.com. After a year of giving talks and meeting incredible people, I wanted this little corner of the internet to feel more like me.",
    ],
    middle: [
      "You’ll find a few of the rooms I’ve spoken in, the communities I’ve helped build, and the people who have shaped how I work.",
      "If we met in one of those rooms, I’m glad we get to cross paths again.",
    ],
    bottom: ["A little less about the pixels, a little more about the person behind them."],
    signoff: "Thanks for stopping by,",
  },
} satisfies Record<string, Letter>;

/** The letter outside the Christmas season (lib/season.ts). */
const ACTIVE_LETTER: Exclude<keyof typeof letters, "holiday"> = "portfolio";

export const letter: Letter = letters[SEASON === "christmas" ? "holiday" : ACTIVE_LETTER];
