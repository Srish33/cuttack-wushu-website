import type { PageHeroContent, PageIntroContent } from './content';

export interface DojosPageContent {
  hero: PageHeroContent;
  viewDetailsLabel: string;
  emptyTitle: string;
  emptyMessage: string;
}

export interface AchievementsPageContent {
  hero: PageHeroContent;
  featuredLabel: string;
  viewDetailsLabel: string;
  cardDetailsLabel: string;
  statsNote: string;
  emptyTitle: string;
  emptyMessage: string;
}

export interface NewsPageContent {
  hero: PageHeroContent;
  announcementsHeading: string;
  announcementHeadings: string[];
  updatingLabel: string;
  announcementsEmptyMessage: string;
  articlesEmptyTitle: string;
  articlesEmptyMessage: string;
  readArticleLabel: string;
  videosHeading: string;
  videoUpdatingLabel: string;
  videosEmptyMessage: string;
}

export interface EventsPageContent {
  hero: PageHeroContent;
  directoryHeading: string;
  viewDetailsLabel: string;
  emptyDateTitle: string;
  emptyDateMessage: string;
  directoryEmptyTitle: string;
  directoryEmptyMessage: string;
  statusTabs: string[];
}

export interface DetailPageIntros {
  dojo: PageIntroContent;
  achievement: PageIntroContent;
  album: PageIntroContent;
  event: PageIntroContent;
  news: PageIntroContent;
  video: PageIntroContent;
  subEvent: PageIntroContent;
}
