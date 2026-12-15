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
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/55 to-navy/25"
      />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-20">
        <h1 className="font-headline text-display-xl-mobile uppercase text-white md:text-display-xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-body-lg text-pale">{description}</p>
      </div>
    </section>
  );
}
