import type { AboutContent, ContactContent, GalleryContent } from '../types/content';

export const aboutContent: AboutContent = {
  intro: {
    eyebrow: 'Our story',
    title: 'About the association',
    description: 'Learn about the Cuttack District Wushu Association and the sport it supports.',
  },
  association: {
    eyebrow: 'About us',
    heading: 'Who are we',
    paragraphs: [
      'The Cuttack District Wushu Association is dedicated to promoting and supporting the development of Wushu in Cuttack, Odisha.',
      'In 1994, Cuttack hosted India’s inaugural Sub-Junior and Junior National Wushu Championships.',
    ],
    image: '/assets/images/association/wao-archival-team-2024.webp',
    imageWidth: 1016,
    imageHeight: 532,
    imageAlt: 'Archival Wushu Association of Orissa team photograph',
    caption: 'From the association archive · 2024',
  },
  values: [
    { title: 'Our mission', text: 'Support the development and visibility of Wushu in Cuttack.' },
    {
      title: 'Our vision',
      text: 'A welcoming and accessible public platform for the local Wushu community.',
    },
    {
      title: 'Our objectives',
      text: 'Share verified association information, sport education, events, and achievements.',
    },
  ],
  members: {
    eyebrow: 'Association leadership',
    heading: 'Association members',
    groups: [
      'Leadership tier · placeholder',
      'Committee tier · placeholder',
      'Member tier · placeholder',
    ],
    placeholderText:
      'Illustrative structure only; official roles, names, and portraits are pending verification.',
    detailsLabel: 'View details',
    modalText: 'Member names, roles, and portraits are pending verification and are not displayed.',
  },
  wushu: {
    eyebrow: 'The sport',
    heading: 'About Wushu',
    description:
      'Wushu includes Taolu, the performance of choreographed routines, and Sanda, a full-contact combat sport.',
    disciplines: [
      {
        title: 'Taolu',
        image: '/assets/images/wushu/taolu-aerial-flying-kick.webp',
        imageWidth: 1200,
        imageHeight: 656,
        imageAlt: 'Illustrative Wushu aerial technique design visual',
        text: 'Taolu routines combine martial techniques, movement, and athletic performance. This Stitch design visual is illustrative, not a historical CDWA photograph.',
      },
      {
        title: 'Sanda',
        image: '/assets/images/dojos/sanda-heavy-bag-conditioning.webp',
        imageWidth: 206,
        imageHeight: 206,
        imageAlt: 'Sanda athletes training with a heavy bag',
        text: 'Sanda is a full-contact discipline. Training and event details should be confirmed with the association.',
      },
    ],
    traditionTitle: 'From tradition to competitive sport',
    traditionText:
      'Learn about Taolu and Sanda and explore the published information available from the association.',
  },
  trainingCentreCta: {
    heading: 'Find a listed training centre',
    buttonLabel: 'Explore dojos',
    buttonHref: '/dojos',
  },
  affiliations: {
    eyebrow: 'Affiliations & recognition',
    heading: 'Verified details pending',
    text: 'Official affiliation names and certificates will be added when supporting records are confirmed.',
    detailsLabel: 'View affiliation details',
    modalTitle: 'Affiliations & recognition',
    modalText:
      'Official affiliation names and certificates will be listed once supporting details are verified.',
    image: '/assets/images/sponsors/partners-strip-placeholder.svg',
    imageWidth: 1200,
    imageHeight: 180,
    imageAlt: 'Affiliation and certificate artwork placeholder',
  },
};

export const contactContent: ContactContent = {
  intro: {
    eyebrow: 'Get in touch',
    title: 'Contact the association',
    description:
      'Use the verified public contact details below or prepare an enquiry. Form delivery will be enabled with the visitor API.',
  },
  secretary: {
    heading: 'General Secretary',
    phoneLabel: '+91 89085 17326',
    phoneHref: 'tel:+918908517326',
    emailLabel: 'prasadnayak2941@gmail.com',
    emailHref: 'mailto:prasadnayak2941@gmail.com',
  },
  map: {
    title: 'Map showing Cuttack, Odisha',
    embedSrc: 'https://maps.google.com/maps?q=Cuttack%2C%20Odisha%2C%20India&output=embed',
  },
  location: {
    heading: 'Location',
    addressLabel: 'Cuttack, Odisha, India',
    mapsLabel: 'Open Cuttack in Maps →',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=Cuttack%2C+Odisha%2C+India',
    noteText:
      'A specific association office address and verified social media links are not available yet. View the',
    noteLinkLabel: 'public dojo listing',
    noteLinkHref: '/dojos',
    noteSuffix: 'for training-centre details.',
  },
  form: {
    heading: 'Send an enquiry',
    description:
      'Fields marked required are validated in your browser. The submission service is not connected yet.',
    submitLabel: 'Submit enquiry',
    fallbackErrorMessage: 'Unable to submit your enquiry.',
    nameLabel: 'Your name',
    emailLabel: 'Email address',
    topicLabel: 'Enquiry topic',
    topics: [
      { value: 'general', label: 'General' },
      { value: 'dojo', label: 'Training centre' },
      { value: 'media', label: 'Media and website' },
    ],
    trainingCentreLabel: 'Training centre',
    trainingCentrePlaceholder: 'For example, Pumas Cuttack',
    messageLabel: 'Message',
  },
};

export const galleryContent: GalleryContent = {
  intro: {
    eyebrow: 'Photo journal',
    title: 'Wushu, in every frame.',
    description:
      'Browse available association and championship imagery. Design visuals are identified as illustrative, not archival.',
  },
  allMomentsHeading: 'All moments',
  albumsHeading: 'Photo albums',
  albumsEmptyTitle: 'No albums published',
  albumsEmptyMessage: 'Photo albums will appear here when available.',
  videosHeading: 'Videos',
  videoLabel: 'Video',
};
