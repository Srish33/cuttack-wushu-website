import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listAchievements } from '../services/achievementsService';
import { calculateMedalStats } from '../utils/medalStats';
import type { Achievement } from '../types/content';

const filters = ['All', 'Taolu', 'Sanda', 'Unspecified'] as const;

export default function AchievementsPage() {
  const state = useAsyncData(listAchievements);
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState<Achievement | null>(null);
  return (
    <main>
      <PageIntro
        eyebrow="Competition record"
        title="Achievements"
        description="Explore available championship records. Individual athletes and medal counts are listed only when verified."
        dark
      />
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(achievements) => {
            const stats = calculateMedalStats(achievements);
            const filtered = achievements.filter(
              (item) => filter === 'All' || item.discipline === filter,
            );
            return (
              <>
                <div className="rounded bg-gradient-to-br from-navy via-raised to-night p-5 dark:from-dark-background-secondary dark:via-navy dark:to-night">
                  <p className="font-label text-label-sm uppercase tracking-widest text-amber">
                    Medal record summary
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {(['gold', 'silver', 'bronze', 'total'] as const).map((medal) => (
                      <div
                        key={medal}
                        className={`p-5 text-center ${medal === 'total' ? 'rounded bg-amber text-navy' : 'rounded border border-darkline bg-raised/70 text-white dark:border-dark-border-default dark:bg-dark-surface'}`}
                      >
                        <p
                          className={`font-label text-label-sm uppercase ${medal === 'total' ? 'text-navy' : 'text-amber'}`}
                        >
                          {medal} medals
                        </p>
                        <p className="mt-2 font-headline text-headline-lg">{stats[medal]}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  Totals are calculated from published individual results. No verified medal results
                  are currently available.
                </p>
                <div
                  role="group"
                  aria-label="Filter achievements"
                  className="mt-8 flex flex-wrap gap-2"
                >
                  {filters.map((name) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={filter === name}
                      onClick={() => setFilter(name)}
                      className={`rounded border px-4 py-2 font-label text-label-md ${filter === name ? 'border-navy bg-navy text-white dark:border-amber dark:bg-amber dark:text-navy' : 'border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface'}`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                {filtered.length ? (
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item) => (
                      <AchievementCard
                        key={item.slug}
                        item={item}
                        onPreview={() => setSelected(item)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <EmptyState
                      title="No records in this category"
                      message="Verified achievements will appear here."
                    />
                  </div>
                )}
              </>
            );
          }}
        </VisitorContentState>
        <section className="mt-14 border-t border-light-border-default pt-8 dark:border-dark-border-default">
          <h2 className="font-headline text-headline-lg uppercase">Association milestones</h2>
          <p className="mt-3 max-w-3xl text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            In 1994, Cuttack hosted India’s inaugural Sub-Junior and Junior National Wushu
            Championships.
          </p>
        </section>
      </section>
      {selected && (
        <ModalDialog title={selected.title} onClose={() => setSelected(null)}>
          <img
            src={selected.image}
            width={selected.imageWidth}
            height={selected.imageHeight}
            alt=""
            className="h-52 w-full rounded object-cover"
          />
          <p className="mt-4 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            {selected.description}
          </p>
          <Link
            to={`/achievements/${selected.slug}`}
            onClick={() => setSelected(null)}
            className="mt-5 inline-block font-label text-label-md underline"
          >
            View full record →
          </Link>
        </ModalDialog>
      )}
    </main>
  );
}

function AchievementCard({ item, onPreview }: { item: Achievement; onPreview: () => void }) {
  return (
    <article className="overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface">
      <img
        src={item.image}
        width={item.imageWidth}
        height={item.imageHeight}
        alt=""
        loading="lazy"
        className="h-52 w-full object-cover"
      />
      <div className="p-5">
        <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
          {item.year}
        </p>
        <h2 className="mt-2 font-title text-title-lg">{item.title}</h2>
        <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
          {item.description}
        </p>
        <Link
          to={`/achievements/${item.slug}`}
          className="mt-4 inline-block font-label text-label-md underline"
        >
          View record details →
        </Link>
        <button
          type="button"
          onClick={onPreview}
          className="ml-4 font-label text-label-md underline"
        >
          Quick view
        </button>
      </div>
    </article>
  );
}
