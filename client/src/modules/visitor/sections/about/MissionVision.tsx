import type { AboutContent } from '../../types/content';

type StatementSection = AboutContent['mission'];

function StatementCard({ id, content }: { id: string; content: StatementSection }) {
  return (
    <article
      id={id}
      className="scroll-mt-24 rounded border border-default bg-surface p-6 shadow-sm md:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold">
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
            {content.icon}
          </span>
        </span>
        <h2 className="font-headline text-headline-lg uppercase text-primary">{content.heading}</h2>
      </div>
      <p className="mt-4 text-body-lg font-medium text-primary">{content.statement}</p>
      <ul className="mt-4 space-y-2">
        {content.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-body-md text-secondary">
            <span className="material-symbols-outlined mt-0.5 text-lg text-gold" aria-hidden="true">
              check
            </span>
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function MissionVision({
  mission,
  vision,
}: {
  mission: StatementSection;
  vision: StatementSection;
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:px-8 py-section-y md:grid-cols-2">
      <StatementCard id="mission" content={mission} />
      <StatementCard id="vision" content={vision} />
    </section>
  );
}
