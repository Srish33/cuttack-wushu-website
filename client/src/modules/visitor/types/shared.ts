export interface PageIntroContent {
  title: string;
  description: string;
}

export interface PageHeroContent extends PageIntroContent {
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface AlbumPhoto {
  src: string;
  width: number;
  height: number;
  alt?: string;
}
