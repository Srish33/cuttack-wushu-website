export interface Dojo {
  slug: string;
  name: string;
  location: string;
  address: string;
  image: string;
  description: string;
  scheduleStatus: string;
  mapQuery: string;
}

export interface Achievement {
  slug: string;
  title: string;
  year: string;
  image: string;
  description: string;
  discipline: 'Taolu' | 'Sanda' | 'Unspecified';
  medal: 'gold' | 'silver' | 'bronze' | null;
}

export interface NewsArticle {
  slug: string;
  title: string;
  dateLabel: string;
  image: string;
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
  subEvents: EventSubEvent[];
}

export interface EventSubEvent {
  slug: string;
  title: string;
  description: string;
}

export interface PhotoAlbum {
  slug: string;
  title: string;
  image: string;
  description: string;
  photos: string[];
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
