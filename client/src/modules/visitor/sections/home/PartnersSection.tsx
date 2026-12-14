import type { HomeHighlightsContent } from '../../types/content';

type PartnersContent = HomeHighlightsContent['partners'];

export function PartnersSection({ content }: { content: PartnersContent }) {
  return (
    <section id="partners" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12">
      <h2 className="text-center font-headline text-headline-md uppercase text-primary">
        {content.heading}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center font-label text-label-sm text-secondary">
        {content.note}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {content.items.map((item, index) => (
          <div
            key={item.name}
            className="flex h-20 w-44 flex-col items-center justify-center gap-1 rounded border border-dashed border-default bg-surface px-3"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gold font-headline text-title-md text-gold"
            >
              {index + 1}
            </span>
            <span className="text-center font-label text-label-sm text-secondary">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
