import type { HomeHighlightsContent } from '../../types/content';

type PartnersContent = HomeHighlightsContent['partners'];

export function PartnersSection({ content }: { content: PartnersContent }) {
  return (
    <section id="partners" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-center font-headline text-headline-md uppercase text-primary">
        {content.heading}
      </h2>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {content.items.map((item) => (
          <div
            key={item.name}
            className="flex h-20 w-44 items-center justify-center bg-transparent px-3"
          >
            <img
              src={item.image}
              alt={item.name}
              width={140}
              height={60}
              loading="lazy"
              className="max-h-54 w-54 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
