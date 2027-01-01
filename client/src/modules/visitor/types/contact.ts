import type { PageHeroContent } from './shared';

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
