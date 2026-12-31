/** A picture of the season for a canvas in a worker, ready to be drawn. */
export const picture = async (name: string) =>
  createImageBitmap(await (await fetch(`/assets/new-year/${name}.webp`)).blob());
