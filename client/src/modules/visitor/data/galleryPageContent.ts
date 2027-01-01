import type { GalleryContent } from '../types/gallery';
import { hero } from './pageHero';

export const galleryContent: GalleryContent = {
  intro: hero([
    'Gallery',
    'Browse available association and championship imagery. Design visuals are identified as illustrative, not archival.',
    '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
    1200,
    900,
  ]),
  allMomentsHeading: 'All Moments',
  albumsHeading: 'Championship Gallery',
  albumsEmptyTitle: 'No albums published',
  albumsEmptyMessage: 'Photo albums will appear here when available.',
  eventsHeading: 'Events Gallery',
  videosHeading: 'Video Gallery',
  videoLabel: 'Video',
  videoUpdatingLabel: 'Video to be updated',
};
