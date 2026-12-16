import type * as PageContents from '../types/pageContent';
import { hero } from './pageHero';

export const newsContent: PageContents.NewsPageContent = {
  hero: hero([
    'News & Updates',
    'Official announcements and editorial updates are published here when details are verified.',
    '/assets/images/events/32nd-odisha-state-championship-2026.webp',
    415,
    250,
  ]),
  announcementsHeading: 'Official Announcements',
  announcementHeadings: ['Reference No', 'Title', 'Published Date', 'View'],
  updatingLabel: 'To be updated',
  announcementsEmptyMessage: 'No current announcement has been confirmed for publication.',
  articlesEmptyTitle: 'No articles match these filters',
  articlesEmptyMessage: 'Try another year. Verified news will appear here.',
  readArticleLabel: 'Read Article',
  videosHeading: 'Highlight Videos',
  videoUpdatingLabel: 'Video to be updated',
  videosEmptyMessage: 'No verified highlight videos are available.',
};
