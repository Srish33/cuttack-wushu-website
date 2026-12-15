export function PageHero({
  title,
  description,
  image,
  imageWidth,
  imageHeight,
  imageAlt = '',
}: {
  title: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      {image && (
        <img
          src={image}
          width={imageWidth}
          height={imageHeight}
          alt={imageAlt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/75 to-burgundy/60"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h1 className="max-w-3xl font-headline text-display-lg-mobile uppercase md:text-display-lg">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-body-lg text-pale">{description}</p>
      </div>
    </header>
  );
}
