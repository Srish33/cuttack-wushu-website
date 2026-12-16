import type * as PageContents from '../types/pageContent';
import { hero } from './pageHero';

export const dojosContent: PageContents.DojosPageContent = {
  hero: hero([
    'Our Dojos',
    'Search public listings for Wushu training centres in Cuttack. Training details are shown only when confirmed.',
    '/assets/images/dojos/pumas-cuttack-training-floor.webp',
    417,
    238,
  ]),
  viewDetailsLabel: 'View Details',
  emptyTitle: 'No matching dojos',
  emptyMessage: 'Try a different search or location.',
};
