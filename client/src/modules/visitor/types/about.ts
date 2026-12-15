import type { PageIntroContent } from './shared';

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
