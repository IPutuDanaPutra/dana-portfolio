/** What the site wears. One switch for everything that comes and goes with the year:
 *  - "christmas": the mailbox in the snow with the holiday letter, and the Santa hat on the portrait;
 *  - "new-year": the Roman candle at the right edge, and the cat with the party hat behind the portrait;
 *  - "everyday": the plain mailbox with the letter named in lib/mailbox.ts. */
export type Season = "christmas" | "new-year" | "everyday";

export const SEASON = "new-year" as Season;
