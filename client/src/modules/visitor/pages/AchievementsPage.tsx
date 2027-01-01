import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { AchievementMedal } from '../components/AchievementMedal';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listAchievements } from '../services/achievementsService';
import { getAchievementsContent } from '../services/siteContentService';
import { calculateMedalStats } from '../utils/medalStats';
import type { Achievement } from '../types/content';

type SortMode = 'newest' | 'oldest' | 'medal';
type MedalFilter = 'all' | 'gold' | 'silver' | 'bronze';

const MEDAL_RANK: Record<string, number> = { gold: 0, silver: 1, bronze: 2 };
const MEDAL_OPTIONS: { value: Exclude<MedalFilter, 'all'>; label: string }[] = [
  { value: 'gold', label: 'Gold' },
  { value: 'silver', label: 'Silver' },
  { value: 'bronze', label: 'Bronze' },
];

function yearValue(item: Achievement): number {
  const match = item.year.match(/\d{4}/);
  return match ? Number(match[0]) : -1;
}

function medalRank(item: Achievement): number {
  return item.medal ? (MEDAL_RANK[item.medal] ?? 3) : 3;
}

function sortAchievements(items: Achievement[], mode: SortMode): Achievement[] {
  const sorted = [...items];
  if (mode === 'newest') sorted.sort((a, b) => yearValue(b) - yearValue(a));
  else if (mode === 'oldest') sorted.sort((a, b) => yearValue(a) - yearValue(b));
  else sorted.sort((a, b) => medalRank(a) - medalRank(b) || yearValue(b) - yearValue(a));
  return sorted;
}

function pickFeatured(items: Achievement[]): Achievement | undefined {
  return sortAchievements(items, 'medal')[0];
}

export default function AchievementsPage() {
  const state = useAsyncData(listAchievements);
  const contentState = useAsyncData(getAchievementsContent);
  const [sort, setSort] = useState<SortMode>('newest');
  const [medalFilter, setMedalFilter] = useState<MedalFilter>('all');
  const [medalMenuOpen, setMedalMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Achievement | null>(null);
  const sections: SectionNavItem[] = [{ id: 'achievement-records', label: 'Achievements' }];
  if (!contentState.data)
    return (
      <main>
        <VisitorContentState state={contentState}>{() => null}</VisitorContentState>
      </main>
    );
  const content = contentState.data;
  return (
    <main>
      <SectionNav sections={sections} />
      <PageHero {...content.hero} />
      <section
        id="achievement-records"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-section-y"
      >
        <VisitorContentState state={state}>
          {(achievements) => {
            const stats = calculateMedalStats(achievements);
            const featured = pickFeatured(achievements);
            const filtered =
              medalFilter === 'all'
                ? achievements
                : achievements.filter((item) => item.medal === medalFilter);
            const sorted = sortAchievements(filtered, sort);
            return (
              <>
                {featured && (
                  <div className="mb-8 grid items-center gap-8 rounded border border-default bg-surface p-6 md:grid-cols-[auto_1fr]">
                    <div className="flex justify-center">
                      <AchievementMedal medal={featured.medal} />
                    </div>
                    <div>
                      <p className="font-label text-label-sm uppercase text-accent-label">
                        {content.featuredLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelected(featured)}
                        className="mt-2 text-left font-headline text-headline-lg uppercase text-primary hover:underline"
                      >
                        {featured.title}
                      </button>
                      <p className="mt-2 text-body-md text-secondary">
                        {featured.year}
                        {featured.medal ? ` · ${featured.medal} medal` : ''}
                      </p>
                      <p className="mt-3 max-w-2xl text-body-md text-secondary">
                        {featured.description}
                      </p>
                    </div>
                  </div>
                )}
                <div className="rounded bg-navy p-5">
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {(['gold', 'silver', 'bronze', 'total'] as const).map((medal) => (
                      <div
                        key={medal}
                        className={`flex flex-col items-center p-5 text-center ${medal === 'total' ? 'rounded bg-amber text-navy' : 'rounded border border-raised bg-medal-surface text-white'}`}
                      >
                        {medal === 'total' ? (
                          <TrophyIcon className="h-10 w-10 text-navy" />
                        ) : (
                          <MedalIcon
                            className={`h-10 w-10 ${medal === 'gold' ? 'text-gold' : medal === 'silver' ? 'text-dark-silver' : 'text-bronze'}`}
                          />
                        )}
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
                <p className="mt-4 text-body-md text-secondary">{content.statsNote}</p>
                <div className="mt-8 flex flex-wrap items-end gap-4">
                  <label className="block w-56 max-w-full font-label text-label-md font-semibold">
                    Sort achievements
                    <select
                      aria-label="Sort achievements"
                      value={sort}
                      onChange={(event) => setSort(event.target.value as SortMode)}
                      className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                      <option value="medal">Medal first</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    aria-expanded={medalMenuOpen}
                    aria-label="Medal filter"
                    onClick={() => setMedalMenuOpen((value) => !value)}
                    className={`inline-flex h-[46px] items-center rounded-md border px-4 font-label text-label-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      medalFilter !== 'all'
                        ? 'border-gold bg-gold text-navy'
                        : 'border-default bg-surface text-primary'
                    }`}
                  >
                    Medal{medalFilter !== 'all' ? `: ${medalFilter}` : ''} ▾
                  </button>
                  {medalMenuOpen && (
                    <span
                      role="group"
                      aria-label="Medal options"
                      className="flex flex-wrap items-center gap-2"
                    >
                      {MEDAL_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={medalFilter === option.value}
                          onClick={() => setMedalFilter(option.value)}
                          className={`inline-flex h-[46px] items-center rounded-full border px-4 font-label text-label-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                            medalFilter === option.value
                              ? 'border-gold bg-gold text-navy'
                              : 'border-default bg-surface text-primary'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                      {medalFilter !== 'all' && (
                        <button
                          type="button"
                          onClick={() => setMedalFilter('all')}
                          className="inline-flex h-[46px] items-center rounded-full border border-default bg-surface px-4 font-label text-label-md text-primary underline"
                        >
                          Clear
                        </button>
                      )}
                    </span>
                  )}
                </div>
                {sorted.length ? (
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {sorted.map((item) => (
                      <AchievementCard
                        key={item.slug}
                        item={item}
                        detailsLabel={content.cardDetailsLabel}
                        onPreview={() => setSelected(item)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <EmptyState title={content.emptyTitle} message={content.emptyMessage} />
                  </div>
                )}
              </>
            );
          }}
        </VisitorContentState>
      </section>
      {selected && (
        <ModalDialog title={selected.title} onClose={() => setSelected(null)} wide>
          <img
            src={selected.image}
            width={selected.imageWidth}
            height={selected.imageHeight}
            alt=""
            className="h-64 w-full rounded object-cover"
          />
          <p className="mt-4 font-label text-label-sm uppercase text-accent-label">
            {selected.year}
            {selected.discipline !== 'Unspecified' ? ` · ${selected.discipline}` : ''}
            {selected.medal ? ` · ${selected.medal} medal` : ''}
          </p>
          <p className="mt-3 text-body-md text-secondary">{selected.description}</p>
          {!selected.medal && (
            <p className="mt-3 text-body-md text-secondary">
              Verified athlete and medal details are pending publication.
            </p>
          )}
          <Link
            to={`/achievements/${selected.slug}`}
            className="mt-5 inline-block rounded bg-navy px-5 py-2.5 font-label text-label-lg text-white hover:bg-button-hover"
          >
            {content.viewDetailsLabel} →
          </Link>
        </ModalDialog>
      )}
    </main>
  );
}

function MedalIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <polygon points="10,2 15,2 13,13 7,10" fill="currentColor" opacity="0.75" />
      <polygon points="22,2 17,2 19,13 25,10" fill="currentColor" opacity="0.75" />
      <circle cx="16" cy="20" r="9" fill="currentColor" />
      <circle cx="16" cy="20" r="5.5" fill="none" strokeWidth="1.6" className="stroke-navy" />
      <polygon
        points="16,16.8 17.3,19.3 20,19.6 18,21.4 18.5,24.1 16,22.7 13.5,24.1 14,21.4 12,19.6 14.7,19.3"
        className="fill-navy"
      />
    </svg>
  );
}

function TrophyIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M9 3h14v8c0 4-3 7-7 7s-7-3-7-7V3zm0 3H4.5C4 9 6.5 13 10 13.6c.3 1.1 1 2.1 2 2.9V22H8v3h16v-3h-4v-5.5c1-.8 1.7-1.8 2-2.9C25.5 13 28 9 27.5 6H23V3H9v3zm-2 3c.2 1.7 1.2 3 2.6 3.4-.2-1.1-.3-2.2-.3-3.4H7zm18 0h-2.3c0 1.2-.1 2.3-.3 3.4C23.8 12 24.8 10.7 25 9z"
      />
    </svg>
  );
}

function AchievementCard({
  item,
  onPreview,
  detailsLabel,
}: {
  item: Achievement;
  onPreview: () => void;
  detailsLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onPreview}
      aria-label={`View achievement: ${item.title}`}
      className="group relative block h-64 w-full overflow-hidden rounded border border-default bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <img
        src={item.image}
        width={item.imageWidth}
        height={item.imageHeight}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:blur-md group-focus-within:scale-110 group-focus-within:blur-md"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-ink/45 transition-opacity duration-500 group-hover:bg-ink/70 group-focus-within:bg-ink/70"
      />
      <span className="absolute inset-x-0 bottom-0 block p-5 text-white transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
        <span className="block font-label text-label-sm uppercase text-amber">{item.year}</span>
        <span className="mt-1 block font-title text-title-lg">{item.title}</span>
        {item.medal ? (
          <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 font-label text-label-sm font-semibold uppercase text-navy">
            {item.medal} medal
          </span>
        ) : (
          <span className="mt-1 block text-body-md text-pale">{item.description}</span>
        )}
      </span>
      <span className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
        <span className="font-label text-label-sm uppercase text-amber">{item.year}</span>
        <span className="mt-2 font-headline text-headline-md uppercase">{item.title}</span>
        <span className="mt-2 line-clamp-1 max-w-full text-body-md text-pale">
          {item.description}
        </span>
        {item.medal && (
          <span className="mt-2 font-label text-label-md uppercase text-amber">
            {item.medal} medal
          </span>
        )}
        <span className="mt-3 font-label text-label-md underline">{detailsLabel} →</span>
      </span>
    </button>
  );
}
