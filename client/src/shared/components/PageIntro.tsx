export function PageIntro({
  title,
  description,
  dark = false,
  level = 1,
}: {
  title: string;
  description: string;
  dark?: boolean;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? 'h1' : 'h2';
  return (
    <header
      className={`flex min-h-[280px] flex-col justify-end px-4 pb-12 pt-16 sm:px-6 md:min-h-[320px] md:pb-14 lg:px-8 ${dark ? 'bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to text-white' : ''}`}
    >
      <div className="mx-auto w-full max-w-7xl text-center">
        <Heading
          className={`mx-auto font-headline text-display-lg-mobile md:text-display-lg uppercase ${dark ? 'text-white' : 'text-primary'}`}
        >
          {title}
        </Heading>
        <p
          className={`mx-auto mt-4 max-w-2xl text-body-lg ${dark ? 'text-muted-on-dark' : 'text-secondary'}`}
        >
          {description}
        </p>
      </div>
    </header>
  );
}
