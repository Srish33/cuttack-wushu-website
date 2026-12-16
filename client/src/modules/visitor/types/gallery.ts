import type { AlbumPhoto, PageHeroContent } from './shared';

export interface PhotoAlbum {
  slug: string;
  title: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
  photos: AlbumPhoto[];
}

export interface VideoItem {
  slug: string;
  title: string;
  description: string;
  videoId: string | null;
  placeholder?: boolean;
}

export interface GalleryContent {
  intro: PageHeroContent;
  allMomentsHeading: string;
  albumsHeading: string;
  albumsEmptyTitle: string;
  albumsEmptyMessage: string;
  eventsHeading: string;
  videosHeading: string;
  videoLabel: string;
  videoUpdatingLabel: string;
}
