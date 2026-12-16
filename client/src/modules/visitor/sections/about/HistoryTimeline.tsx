import type { AboutContent } from '../../types/content';

type HistoryContent = AboutContent['history'];

export function HistoryTimeline({ content }: { content: HistoryContent }) {
  return (
    <section
      id="history"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-section-y"
    >
      <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
        {content.heading}
      </h2>
      <p className="mt-3 max-w-2xl text-body-lg text-secondary">{content.intro}</p>
      <ol className="relative ml-3 mt-10 space-y-8 border-l-2 border-gold/50">
        {content.milestones.map((milestone) => (
          <li key={milestone.period} className="relative pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-page bg-gold"
            />
            <p className="font-label text-label-md uppercase tracking-widest text-accent-label">
              {milestone.period}
            </p>
            <h3 className="mt-1 font-title text-title-lg text-primary">{milestone.title}</h3>
            <p className="mt-1 max-w-2xl text-body-md text-secondary">{milestone.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 font-label text-label-sm text-secondary">{content.demoNote}</p>
    </section>
  );
}
