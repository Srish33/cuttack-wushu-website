export function PageIntro({
  eyebrow,
  title,
  description,
  dark = false,
  level = 1,
}: {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? 'h1' : 'h2';
  return (
    <header
      className={`px-6 py-14 md:py-20 ${dark ? 'bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to text-white' : ''}`}
    >
      <div className="mx-auto max-w-6xl">
        <p
          className={`font-label text-label-sm uppercase tracking-widest ${dark ? 'text-amber' : 'text-accent-label'}`}
        >
          {eyebrow}
        </p>
        <Heading
          className={`mt-3 font-headline text-display-lg-mobile md:text-display-lg uppercase ${dark ? 'text-white' : 'text-primary'}`}
        >
          {title}
        </Heading>
        <p
          className={`mt-4 max-w-2xl text-body-lg ${dark ? 'text-muted-on-dark' : 'text-secondary'}`}
        >
          {description}
        </p>
      </div>
    </header>
  );
}
