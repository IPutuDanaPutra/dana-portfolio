/** A picture on a case study page's polaroid board. Files live in public/assets/mentoring/ as
 *  `<file>-<width>.avif|webp` (two widths, 1x and 2x of the card); the alt text is the description, since
 *  the polaroids carry no caption. */
export type CasePhoto = {
  file: string;
  widths: readonly [number, number];
  alt: string;
  /** Height divided by width of the files; square when left out. */
  ratio?: number;
};
