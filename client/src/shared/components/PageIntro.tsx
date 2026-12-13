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
      className={`px-6 py-14 md:py-20 ${dark ? 'bg-gradient-to-br from-navy via-raised to-night text-white dark:from-dark-background-secondary dark:via-navy dark:to-night' : ''}`}
    >
      <div className="mx-auto max-w-6xl">
        <p
          className={`font-label text-label-sm uppercase tracking-widest ${dark ? 'text-amber' : 'text-light-accent-label dark:text-dark-accent-label'}`}
        >
          {eyebrow}
        </p>
        <Heading
          className={`mt-3 font-headline text-display-lg-mobile md:text-display-lg uppercase ${dark ? 'text-white' : 'text-light-text-primary dark:text-dark-text-primary'}`}
        >
          {title}
        </Heading>
        <p
          className={`mt-4 max-w-2xl text-body-lg ${dark ? 'text-pale dark:text-dark-text-secondary' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}
        >
          {description}
        </p>
      </div>
    </header>
  );
}
