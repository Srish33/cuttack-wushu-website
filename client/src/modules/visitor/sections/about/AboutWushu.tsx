import type { AboutContent } from '../../types/content';

type AboutWushuContent = AboutContent['wushu'];

export function AboutWushu({ content }: { content: AboutWushuContent }) {
  return (
    <section
      id="about-wushu"
      className="scroll-mt-24 bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to px-6 py-section-y text-white"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
          {content.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-body-lg text-pale">{content.description}</p>
        <h3 className="mt-8 font-headline text-headline-md uppercase text-white">
          {content.topicsHeading}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Wushu qualities">
          {content.topics.map((topic) => (
            <li
              key={topic}
              className="rounded-full border border-gold/60 px-3 py-1 font-label text-label-md text-amber"
            >
              {topic}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {content.disciplines.map((discipline) => (
            <article
              key={discipline.title}
              className="overflow-hidden rounded border border-raised bg-surface text-primary shadow-sm"
            >
              {discipline.image && (
                <img
                  src={discipline.image}
                  width={discipline.imageWidth}
                  height={discipline.imageHeight}
                  alt={discipline.imageAlt ?? ''}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              )}
              <div className="p-6">
                <h3 className="font-headline text-headline-md uppercase">{discipline.title}</h3>
                <p className="mt-3 text-body-md text-secondary">{discipline.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
