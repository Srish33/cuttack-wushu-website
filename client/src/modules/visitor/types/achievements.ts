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
