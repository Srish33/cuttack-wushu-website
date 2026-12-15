import { Link } from 'react-router-dom';
import { AchievementMedal } from '../../components/AchievementMedal';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listAchievements } from '../../services/achievementsService';
import type { HomeHighlightsContent } from '../../types/content';
import { EmptyState } from '../../../../shared/components/EmptyState';

type FeaturedContent = HomeHighlightsContent['featuredAchievements'];

const MEDAL_LABELS = {
  gold: 'Gold medal',
  silver: 'Silver medal',
  bronze: 'Bronze medal',
} as const;

export function FeaturedAchievement({ content }: { content: FeaturedContent }) {
  const state = useAsyncData(listAchievements);
  return (
    <section
      id="featured-achievement"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8 py-section-y"
    >
      <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
        {content.heading}
      </h2>
      <VisitorContentState state={state}>
        {(achievements) => {
          const featured = achievements[0];
          if (!featured)
            return (
              <div className="mt-6">
                <EmptyState title={content.emptyTitle} message={content.emptyMessage} />
              </div>
            );
          return (
            <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
              <div className="flex justify-center">
                <AchievementMedal medal={featured.medal} className="h-auto w-40 sm:w-44 md:w-52" />
              </div>
              <div>
                <img
                  src={featured.image}
                  width={featured.imageWidth}
                  height={featured.imageHeight}
                  alt=""
                  loading="lazy"
                  className="h-64 w-full rounded border border-default object-cover"
                />
                <p className="mt-5 font-label text-label-md uppercase tracking-widest text-accent-label">
                  {featured.year}
                  {featured.discipline !== 'Unspecified' ? ` · ${featured.discipline}` : ''}
                  {featured.medal ? ` · ${MEDAL_LABELS[featured.medal]}` : ''}
                </p>
                <h3 className="mt-2 font-headline text-headline-lg uppercase text-primary">
                  {featured.title}
                </h3>
                <p className="mt-3 text-body-lg text-secondary">
                  {featured.medal ? MEDAL_LABELS[featured.medal] : content.medalPendingText}
                </p>
                <p className="mt-2 text-body-md text-secondary">{featured.description}</p>
                <Link
                  to={`/achievements/${featured.slug}`}
                  className="mt-5 inline-block rounded bg-gradient-to-r from-button-primary to-rust px-5 py-2.5 font-label text-label-lg text-white hover:from-rust hover:to-button-primary"
                >
                  {content.viewDetailsLabel} →
                </Link>
              </div>
            </div>
          );
        }}
      </VisitorContentState>
    </section>
  );
}
