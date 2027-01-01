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

export interface PartnerItemContent {
  name: string;
  image: string;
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
    items: PartnerItemContent[];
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
