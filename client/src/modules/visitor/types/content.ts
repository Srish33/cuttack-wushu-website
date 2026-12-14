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
  alt?: string;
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

export interface PageIntroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface HomeHeroButton {
  label: string;
  href: string;
  variant: 'outline' | 'light' | 'primary';
}

export interface HomeHeroContent {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  illustrativeNote: string;
  buttons: HomeHeroButton[];
}

export interface HomeCardContent {
  title: string;
  text: string;
}

export interface HomeAboutContent {
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  caption: string;
  heading: string;
  paragraphs: string[];
  mission: HomeCardContent;
  vision: HomeCardContent;
  readMoreLabel: string;
  readMoreHref: string;
}

export interface HomeDisciplineContent {
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  text: string;
}

export interface HomeWushuContent {
  eyebrow: string;
  heading: string;
  description: string;
  disciplines: HomeDisciplineContent[];
  exploreLabel: string;
  exploreHref: string;
}

export interface HomeDojosIntroContent {
  eyebrow: string;
  title: string;
  description: string;
  cardLinkLabel: string;
  emptyTitle: string;
  emptyMessage: string;
}

export interface HomeExploreCardContent {
  title: string;
  href: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export interface HomeExploreContent {
  eyebrow: string;
  heading: string;
  cards: HomeExploreCardContent[];
}

export interface HomeFaqBandContent {
  eyebrow: string;
  heading: string;
  text: string;
  linkLabel: string;
  linkHref: string;
  cardTitle: string;
  cardText: string;
  cardLinkLabel: string;
  cardLinkHref: string;
}

export interface HomeHighlightsContent {
  featuredAchievements: {
    eyebrow: string;
    heading: string;
    viewAllLabel: string;
    viewAllHref: string;
    pendingText: string;
    emptyTitle: string;
    emptyMessage: string;
  };
  latestNews: {
    eyebrow: string;
    heading: string;
    linkLabel: string;
    linkHref: string;
    emptyTitle: string;
    emptyMessage: string;
  };
  upcomingEvents: {
    eyebrow: string;
    heading: string;
    linkLabel: string;
    linkHref: string;
    emptyMessage: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    pendingLabel: string;
    quotes: string[];
  };
  photoJournal: {
    eyebrow: string;
    heading: string;
    linkLabel: string;
    linkHref: string;
    imageAlt: string;
  };
  partners: {
    heading: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
  };
}

export interface HomeContent {
  liveUpdateNotices: string[];
  hero: HomeHeroContent;
  about: HomeAboutContent;
  wushu: HomeWushuContent;
  dojosIntro: HomeDojosIntroContent;
  explore: HomeExploreContent;
  faqBand: HomeFaqBandContent;
  highlights: HomeHighlightsContent;
}

export interface AboutInfoCardContent {
  title: string;
  text: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}

export interface AboutContent {
  intro: PageIntroContent;
  association: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    caption: string;
  };
  values: AboutInfoCardContent[];
  members: {
    eyebrow: string;
    heading: string;
    groups: string[];
    placeholderText: string;
    detailsLabel: string;
    modalText: string;
  };
  wushu: {
    eyebrow: string;
    heading: string;
    description: string;
    disciplines: AboutInfoCardContent[];
    traditionTitle: string;
    traditionText: string;
  };
  trainingCentreCta: {
    heading: string;
    buttonLabel: string;
    buttonHref: string;
  };
  affiliations: {
    eyebrow: string;
    heading: string;
    text: string;
    detailsLabel: string;
    modalTitle: string;
    modalText: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
  };
}

export interface ContactTopicOption {
  value: string;
  label: string;
}

export interface ContactContent {
  intro: PageIntroContent;
  secretary: {
    heading: string;
    phoneLabel: string;
    phoneHref: string;
    emailLabel: string;
    emailHref: string;
  };
  map: {
    title: string;
    embedSrc: string;
  };
  location: {
    heading: string;
    addressLabel: string;
    mapsLabel: string;
    mapsHref: string;
    noteText: string;
    noteLinkLabel: string;
    noteLinkHref: string;
    noteSuffix: string;
  };
  form: {
    heading: string;
    description: string;
    submitLabel: string;
    fallbackErrorMessage: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topics: ContactTopicOption[];
    trainingCentreLabel: string;
    trainingCentrePlaceholder: string;
    messageLabel: string;
  };
}

export interface GalleryContent {
  intro: PageIntroContent;
  allMomentsHeading: string;
  albumsHeading: string;
  albumsEmptyTitle: string;
  albumsEmptyMessage: string;
  videosHeading: string;
  videoLabel: string;
}

export interface VisitorContent {
  dojos: Dojo[];
  achievements: Achievement[];
  news: NewsArticle[];
  events: CalendarEvent[];
  albums: PhotoAlbum[];
  videos: VideoItem[];
  faqs: FaqItem[];
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
  gallery: GalleryContent;
}
