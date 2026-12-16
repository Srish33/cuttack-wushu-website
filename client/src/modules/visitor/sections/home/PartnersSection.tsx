import type { HomeHighlightsContent } from '../../types/content';

type PartnersContent = HomeHighlightsContent['partners'];

export function PartnersSection({ content }: { content: PartnersContent }) {
  return (
    <section id="partners" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-center font-headline text-headline-md uppercase text-primary">
        {content.heading}
      </h2>
      <div className="mt-6 flex justify-center">
        <img
          src={content.image.src}
          width={content.image.width}
          height={content.image.height}
          alt={content.image.alt}
          className="max-w-full h-auto rounded border border-default"
          loading="lazy"
        />
      </div>
    </section>
  );
}
