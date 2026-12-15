import type { HomeHighlightsContent } from '../../types/content';
import { FeaturedAchievement } from './FeaturedAchievement';
import { LatestNewsSection } from './LatestNewsSection';
import { PartnersSection } from './PartnersSection';
import { TestimonialsSection } from './TestimonialsSection';
import { UpcomingEventsSection } from './UpcomingEventsSection';
import { WushuInFrame } from './WushuInFrame';

export function HomeHighlights({ highlights }: { highlights: HomeHighlightsContent }) {
  return (
    <>
      <FeaturedAchievement content={highlights.featuredAchievements} />
      <LatestNewsSection content={highlights.latestNews} />
      <UpcomingEventsSection content={highlights.upcomingEvents} />
      <TestimonialsSection content={highlights.testimonials} />
      <WushuInFrame content={highlights.photoJournal} />
      <PartnersSection content={highlights.partners} />
    </>
  );
}
