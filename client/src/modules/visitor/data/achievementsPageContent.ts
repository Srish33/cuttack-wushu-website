import type * as PageContents from '../types/pageContent';
import { hero } from './pageHero';

export const achievementsContent: PageContents.AchievementsPageContent = {
  hero: hero([
    'Great Achievements',
    'Explore available championship records. Individual athletes and medal counts are listed only when verified.',
    '/assets/images/achievements/27th-odisha-state-championship-2019.webp',
    1200,
    395,
  ]),
  featuredLabel: 'Featured achievement',
  viewDetailsLabel: 'View Details',
  cardDetailsLabel: 'View details',
  statsNote:
    'Totals are calculated from published individual results. No verified medal results are currently available.',
  emptyTitle: 'No records in this category',
  emptyMessage: 'Verified achievements will appear here.',
};
