import type { AboutContent } from '../../types/content';

type ObjectivesContent = AboutContent['objectives'];

export function Objectives({ content }: { content: ObjectivesContent }) {
  return (
    <section
      id="objectives"
      className="scroll-mt-24 bg-background-secondary px-4 sm:px-6 lg:px-8 py-section-y"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
          {content.heading}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.title}
              className="rounded border border-default bg-surface p-6 shadow-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <h3 className="mt-4 font-title text-title-lg text-primary">{item.title}</h3>
              <p className="mt-2 text-body-md text-secondary">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 font-label text-label-sm text-secondary">{content.demoNote}</p>
      </div>
    </section>
  );
}
