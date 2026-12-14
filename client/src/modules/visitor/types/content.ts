export interface Dojo {
  slug: string;
  name: string;
  location: string;
  address: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
  scheduleStatus: string;
  mapQuery: string;
}

export interface Achievement {
  slug: string;
  title: string;
  year: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
  discipline: 'Taolu' | 'Sanda' | 'Unspecified';
  medal: 'gold' | 'silver' | 'bronze' | null;
}

export interface NewsArticle {
  slug: string;
  title: string;
  dateLabel: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  category: string;
  summary: string;
}

export interface CalendarEvent {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  subEvents: EventSubEvent[];
}

export interface EventSubEvent {
  slug: string;
  title: string;
  description: string;
}

export interface AlbumPhoto {
  src: string;
  width: number;
  height: number;
}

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
}

export interface FaqItem {
  topic: string;
  question: string;
  answer: string;
}

export interface VisitorContent {
  dojos: Dojo[];
  achievements: Achievement[];
  news: NewsArticle[];
  events: CalendarEvent[];
  albums: PhotoAlbum[];
  videos: VideoItem[];
  faqs: FaqItem[];
}
