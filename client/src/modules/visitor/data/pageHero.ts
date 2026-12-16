type HeroTuple = [string, string, string, number, number];

/** Builds a PageHeroContent from the compact per-page hero tuples. */
export function hero([title, description, image, imageWidth, imageHeight]: HeroTuple) {
  return {
    title,
    description,
    image,
    imageWidth,
    imageHeight,
    imageAlt: '',
  };
}
