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
  dateISO?: string;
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
  venue?: string;
  durationLabel?: string;
  placeholder?: boolean;
}
export interface OfficialAnnouncement {
  referenceNo: string;
  title: string;
  dateLabel: string;
  dateISO?: string;
  placeholder?: boolean;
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
  placeholder?: boolean;
}

export interface FaqItem {
  topic: string;
  question: string;
  answer: string;
}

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

export interface HomeHeroButton {
  label: string;
  href: string;
  variant: 'outline' | 'light' | 'primary';
}

export interface HomeHeroContent {
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  buttons: HomeHeroButton[];
}

export interface HomeAboutContent {
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  heading: string;
  paragraphs: string[];
  readMoreLabel: string;
  readMoreHref: string;
}

export interface HomeWushuContent {
  heading: string;
  description: string;
  exploreLabel: string;
  exploreHref: string;
}

export interface HomeDojosIntroContent {
  title: string;
  description: string;
  disciplineLabel: string;
  cardLinkLabel: string;
  emptyTitle: string;
  emptyMessage: string;
}

export interface HomeFaqBandContent {
  heading: string;
  text: string;
  linkLabel: string;
  linkHref: string;
  cardTitle: string;
  cardText: string;
  cardLinkLabel: string;
  cardLinkHref: string;
}

export interface TestimonialItemContent {
  name: string;
  role: string;
  quote: string;
}

export interface HomeDemoEventContent {
  title: string;
  dateLabel: string;
  venueLabel: string;
  description: string;
  category: string;
}

export interface HomeHighlightsContent {
  featuredAchievements: {
    heading: string;
    viewDetailsLabel: string;
    medalPendingText: string;
    emptyTitle: string;
    emptyMessage: string;
  };
  latestNews: {
    eyebrow: string;
    linkLabel: string;
    linkHref: string;
    readLabel: string;
    emptyTitle: string;
    emptyMessage: string;
  };
  upcomingEvents: {
    heading: string;
    linkLabel: string;
    linkHref: string;
    viewDetailsLabel: string;
    venuePendingLabel: string;
    emptyMessage: string;
    demoNote: string;
    demoItems: HomeDemoEventContent[];
  };
  testimonials: {
    heading: string;
    items: TestimonialItemContent[];
  };
  photoJournal: {
    heading: string;
    linkLabel: string;
    linkHref: string;
    imageAlt: string;
  };
  partners: {
    heading: string;
    items: { name: string }[];
  };
}

export interface HomeContent {
  liveUpdateNotices: string[];
  hero: HomeHeroContent;
  about: HomeAboutContent;
  wushu: HomeWushuContent;
  dojosIntro: HomeDojosIntroContent;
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

export interface AboutObjectiveContent {
  title: string;
  text: string;
  icon: string;
}

export interface AboutHistoryMilestoneContent {
  period: string;
  title: string;
  text: string;
}

export interface AboutMemberContent {
  id: string;
  name: string;
  designation: string;
  bio: string;
  email: string;
  phone: string;
  displayOrder: number;
  reportsTo: string | null;
}

export interface AboutCertificateContent {
  title: string;
  issuer: string;
  category: string;
  kind: 'image' | 'pdf';
  src?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}

export interface AboutContent {
  intro: PageIntroContent;
  association: {
    heading: string;
    paragraphs: string[];
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    caption: string;
  };
  mission: {
    heading: string;
    statement: string;
    points: string[];
    icon: string;
  };
  vision: {
    heading: string;
    statement: string;
    points: string[];
    icon: string;
  };
  objectives: {
    heading: string;
    demoNote: string;
    items: AboutObjectiveContent[];
  };
  history: {
    heading: string;
    intro: string;
    demoNote: string;
    milestones: AboutHistoryMilestoneContent[];
  };
  members: {
    heading: string;
    demoNote: string;
    viewAllLabel: string;
    showLessLabel: string;
    members: AboutMemberContent[];
  };
  wushu: {
    heading: string;
    description: string;
    topicsHeading: string;
    topics: string[];
    disciplines: AboutInfoCardContent[];
  };
  recognitions: {
    heading: string;
    demoNote: string;
    viewLabel: string;
    items: AboutCertificateContent[];
  };
}

export interface ContactTopicOption {
  value: string;
  label: string;
}

export interface ContactContent {
  intro: PageHeroContent;
  associationContactLabel: string;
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
  };
  form: {
    heading: string;
    description: string;
    submitLabel: string;
    fallbackErrorMessage: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    topicLabel: string;
    topics: ContactTopicOption[];
    trainingCentreLabel: string;
    trainingCentrePlaceholder: string;
    messageLabel: string;
  };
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

export interface VisitorContent {
  dojos: Dojo[];
  achievements: Achievement[];
  news: NewsArticle[];
  announcements: OfficialAnnouncement[];
  events: CalendarEvent[];
  albums: PhotoAlbum[];
  videos: VideoItem[];
  faqs: FaqItem[];
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
  gallery: GalleryContent;
}
