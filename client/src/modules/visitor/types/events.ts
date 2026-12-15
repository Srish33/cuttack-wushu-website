export interface EventSubEvent {
  slug: string;
  title: string;
  description: string;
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
  venue?: string;
  durationLabel?: string;
  placeholder?: boolean;
}
