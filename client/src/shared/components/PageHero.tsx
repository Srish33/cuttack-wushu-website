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
      <div aria-hidden="true" className="hero-dark-overlay absolute inset-0" />
      <div className="relative mx-auto flex min-h-[340px] max-w-7xl flex-col items-center justify-end px-4 pb-10 pt-24 text-center sm:px-6 md:min-h-[400px] md:pb-14 lg:px-8">
        <h1 className="mx-auto max-w-3xl font-headline text-display-lg-mobile uppercase md:text-display-lg">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-pale">{description}</p>
      </div>
    </header>
  );
}
