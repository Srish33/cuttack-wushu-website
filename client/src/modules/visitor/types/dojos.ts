import type { AlbumPhoto } from './shared';

export interface Dojo {
  slug: string;
  name: string;
  location: string;
  address: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
  disciplineFocus?: 'Taolu' | 'Sanda' | 'Both';
  scheduleStatus: string;
  mapQuery: string;
  disciplines?: string[];
  phone?: string;
  email?: string;
  photos?: AlbumPhoto[];
  placeholder?: boolean;
}
