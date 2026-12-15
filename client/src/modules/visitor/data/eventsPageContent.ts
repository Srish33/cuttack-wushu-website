import type * as PageContents from '../types/pageContent';
import { hero } from './pageHero';

export const eventsContent: PageContents.EventsPageContent = {
  hero: hero([
    'Events',
    'Browse confirmed association events. Calendar entries are derived from published event dates.',
    '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
    1200,
    900,
  ]),
  directoryHeading: 'Event Directory',
  viewDetailsLabel: 'View Details',
  emptyDateTitle: 'No events on this date',
  emptyDateMessage: 'No verified events are published for {date}.',
  directoryEmptyTitle: 'No events match this search',
  directoryEmptyMessage:
    'Try a different search or category. Verified event dates will appear here.',
  statusTabs: ['Upcoming', 'Ongoing', 'Past events'],
};
