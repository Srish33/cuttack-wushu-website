import type * as PageContents from '../types/pageContent';

const t = (title: string, description: string) => ({ title, description });

export const faqsIntro = t(
  'Frequently asked questions',
  'Browse common topics or prepare a question for the Association.',
);

export const detailIntros: PageContents.DetailPageIntros = {
  dojo: t(
    'Dojo details',
    'Public listing information. Instructor and coach names are not displayed.',
  ),
  achievement: t('Record details', 'Only verified event information is shown.'),
  album: t('Album details', 'A selection of available association and championship photographs.'),
  event: t(
    'Event details',
    'Dates, venue details, and sub-events are listed only after confirmation.',
  ),
  news: t(
    'Association update',
    'Verified editorial content from the Cuttack District Wushu Association.',
  ),
  video: t('Video view', 'Watch association videos when a verified YouTube source is available.'),
  subEvent: t(
    'Sub-event details',
    'Competition divisions and session information appear when confirmed.',
  ),
};
