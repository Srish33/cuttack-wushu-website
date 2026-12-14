import type { HomeHighlightsContent } from '../../types/content';

type TestimonialsContentData = HomeHighlightsContent['testimonials'];

function initialsFor(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function TestimonialsSection({ content }: { content: TestimonialsContentData }) {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-section-y">
      <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
        {content.heading}
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {content.items.map((item) => (
          <figure
            key={item.name}
            className="rounded border border-default bg-surface p-6 shadow-sm"
          >
            <span className="material-symbols-outlined text-3xl text-gold" aria-hidden="true">
              format_quote
            </span>
            <blockquote className="mt-3 text-body-lg text-secondary">“{item.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold font-headline text-title-md text-navy"
              >
                {initialsFor(item.name)}
              </span>
              <span>
                <span className="block font-title font-semibold text-primary">{item.name}</span>
                <span className="block font-label text-label-sm text-accent-label">
                  {item.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 border-t border-default pt-3 font-label text-label-sm text-secondary">
        {content.demoLabel}
      </p>
    </section>
  );
}
