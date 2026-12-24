import type { Letter } from "@/lib/mailbox";

export const picture = (name: string) => `/assets/mailbox/${name}.webp`;

export const boxPicture = (letter: Letter) =>
  picture(letter.theme === "christmas" ? "box-snow" : "box-plain");

/** What stands in the corner before anyone touches it. */
export const dockPictures = (letter: Letter) => [
  boxPicture(letter),
  picture("roof-seal"),
  ...(letter.theme === "christmas"
    ? [
        "bauble-ruby",
        "bauble-gold",
        "bauble-star",
        "bracket-ice",
        "bracket-drift",
        "bracket-rime",
      ].map(picture)
    : []),
];
