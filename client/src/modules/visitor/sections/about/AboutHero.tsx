export function AboutHero({
  title,
  description,
  image,
  imageWidth,
  imageHeight,
  imageAlt,
}: {
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}) {
  return (
    <section className="relative flex min-h-[420px] items-end overflow-hidden bg-navy">
      <img
        src={image}
        width={imageWidth}
        height={imageHeight}
        fetchPriority="high"
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="hero-dark-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-20 text-center sm:px-6 md:pb-14 lg:px-8">
        <h1 className="mx-auto font-headline text-display-xl-mobile uppercase text-white md:text-display-xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-pale">{description}</p>
      </div>
    </section>
  );
}
