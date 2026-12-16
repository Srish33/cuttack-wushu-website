export interface NewsArticle {
  slug: string;
  title: string;
  dateLabel: string;
  dateISO?: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  category: string;
  summary: string;
}

export interface OfficialAnnouncement {
  referenceNo: string;
  title: string;
  dateLabel: string;
  dateISO?: string;
  placeholder?: boolean;
}
