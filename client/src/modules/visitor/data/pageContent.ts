import type { AboutContent, ContactContent, GalleryContent } from '../types/content';
import type * as PageContents from '../types/pageContent';

const t = (title: string, description: string) => ({ title, description });

const hero = ([title, description, image, imageWidth, imageHeight]: [
  string,
  string,
  string,
  number,
  number,
]) => ({ title, description, image, imageWidth, imageHeight, imageAlt: '' });

export const aboutContent: AboutContent = {
  intro: {
    title: 'About Us',
    description: 'Learn about the Cuttack District Wushu Association and the sport it supports.',
  },
  association: {
    heading: 'About the Association',
    paragraphs: [
      'The Cuttack District Wushu Association is dedicated to promoting and supporting the development of Wushu in Cuttack, Odisha.',
      'In 1994, Cuttack hosted India’s inaugural Sub-Junior and Junior National Wushu Championships.',
      'The association works with affiliated training centres and athletes to promote Wushu across the district, supporting participation in both Taolu and Sanda.',
    ],
    image: '/assets/images/association/wao-archival-team-2024.webp',
    imageWidth: 1016,
    imageHeight: 532,
    imageAlt: 'Archival Wushu Association of Orissa team photograph',
    caption: 'From the association archive · 2024',
  },
  mission: {
    heading: 'Our Mission',
    statement:
      'To promote Wushu across Cuttack district by supporting accessible training, encouraging participation, and helping athletes develop with discipline and sportsmanship.',
    points: [
      'Promote accessible Wushu training across the district.',
      'Encourage participation in Taolu and Sanda for all ages.',
      'Support athlete development through structured practice and competition opportunities.',
    ],
    icon: 'flag',
  },
  vision: {
    heading: 'Our Vision',
    statement:
      'A vibrant Cuttack Wushu community where every aspiring athlete can discover Wushu, train with dedicated centres, and compete with pride.',
    points: [
      'Visible and welcoming pathways into Wushu for beginners.',
      'Strong affiliated training centres across the district.',
      'Athletes prepared for state and national competition.',
    ],
    icon: 'visibility',
  },
  objectives: {
    heading: 'Our Objectives',
    demoNote:
      'Illustrative demo objectives — to be confirmed as official association objectives after approval.',
    items: [
      {
        title: 'Promote Wushu',
        text: 'Raise awareness of Wushu as a martial art and modern sport in Cuttack.',
        icon: 'sports_martial_arts',
      },
      {
        title: 'Encourage Participation',
        text: 'Invite athletes of all levels to take part in Taolu and Sanda training.',
        icon: 'groups',
      },
      {
        title: 'Support Training Centres',
        text: 'Work with affiliated training centres to grow quality local instruction.',
        icon: 'location_on',
      },
      {
        title: 'Develop Athletes',
        text: 'Support long-term athlete development through regular training and guidance.',
        icon: 'trending_up',
      },
      {
        title: 'Sportsmanship and Discipline',
        text: 'Promote respect, discipline and fair play on and off the mat.',
        icon: 'handshake',
      },
      {
        title: 'Support Competition',
        text: 'Encourage participation in district, state and national championships.',
        icon: 'emoji_events',
      },
    ],
  },
  history: {
    heading: 'History',
    intro:
      'Key milestones in the association’s journey will be published here once verified records are confirmed.',
    demoNote:
      'Illustrative layout — the timeline entries shown are placeholders pending verification and are not recorded history.',
    milestones: [
      {
        period: 'Milestone 01',
        title: 'Verified milestone to be published',
        text: 'Placeholder entry demonstrating how confirmed association history will appear in this timeline.',
      },
      {
        period: 'Milestone 02',
        title: 'Verified milestone to be published',
        text: 'Placeholder entry demonstrating how confirmed association history will appear in this timeline.',
      },
      {
        period: 'Milestone 03',
        title: 'Verified milestone to be published',
        text: 'Placeholder entry demonstrating how confirmed association history will appear in this timeline.',
      },
    ],
  },
  members: {
    heading: 'Association Members',
    demoNote:
      'Illustrative demo members — fictional names and non-operational contact details are shown for layout until verified office-bearer records are published.',
    viewAllLabel: 'View All Members',
    showLessLabel: 'Show Less',
    members: [
      {
        id: 'demo-president',
        name: 'Arjun Demo',
        designation: 'President',
        bio: 'Demo biography placeholder for the association president profile. A verified biography will be published after approval.',
        email: 'president@example.com',
        phone: '+91 90000 00000',
        displayOrder: 1,
        reportsTo: null,
      },
      {
        id: 'demo-secretary',
        name: 'Priya Demo',
        designation: 'General Secretary',
        bio: 'Demo biography placeholder for the general secretary profile. A verified biography will be published after approval.',
        email: 'secretary@example.com',
        phone: '+91 90000 00001',
        displayOrder: 2,
        reportsTo: 'demo-president',
      },
      {
        id: 'demo-treasurer',
        name: 'Suman Demo',
        designation: 'Treasurer',
        bio: 'Demo biography placeholder for the treasurer profile. A verified biography will be published after approval.',
        email: 'treasurer@example.com',
        phone: '+91 90000 00002',
        displayOrder: 3,
        reportsTo: 'demo-president',
      },
      {
        id: 'demo-joint-secretary',
        name: 'Kabir Demo',
        designation: 'Joint Secretary',
        bio: 'Demo biography placeholder for the joint secretary profile. A verified biography will be published after approval.',
        email: 'joint.secretary@example.com',
        phone: '+91 90000 00003',
        displayOrder: 4,
        reportsTo: 'demo-secretary',
      },
      {
        id: 'demo-member-one',
        name: 'Ananya Demo',
        designation: 'Executive Member',
        bio: 'Demo biography placeholder for an executive member profile. A verified biography will be published after approval.',
        email: 'member.one@example.com',
        phone: '+91 90000 00004',
        displayOrder: 5,
        reportsTo: 'demo-president',
      },
      {
        id: 'demo-member-two',
        name: 'Rohan Demo',
        designation: 'Executive Member',
        bio: 'Demo biography placeholder for an executive member profile. A verified biography will be published after approval.',
        email: 'member.two@example.com',
        phone: '+91 90000 00005',
        displayOrder: 6,
        reportsTo: 'demo-secretary',
      },
    ],
  },
  wushu: {
    heading: 'About Wushu',
    description:
      'Wushu is a Chinese martial art and modern sport that combines traditional martial arts techniques with athletic performance, developing coordination, strength, flexibility, balance and discipline through disciplined practice and competition.',
    topicsHeading: 'What Wushu Develops',
    topics: [
      'Coordination',
      'Strength',
      'Flexibility',
      'Balance',
      'Discipline',
      'Athletic Performance',
      'Competitive Disciplines',
    ],
    disciplines: [
      {
        title: 'Taolu',
        image: '/assets/images/athletes/taolu-national-games-2025.webp',
        imageWidth: 225,
        imageHeight: 225,
        imageAlt: 'Taolu at the 38th National Games, 2025',
        text: 'Taolu consists of choreographed martial arts routines involving stances, kicks, punches, jumps, balance and coordinated movements.',
      },
      {
        title: 'Sanda',
        image: '/assets/images/dojos/sanda-heavy-bag-conditioning.webp',
        imageWidth: 206,
        imageHeight: 206,
        imageAlt: 'Sanda athletes training with a heavy bag',
        text: 'Sanda is a competitive combat discipline involving striking techniques such as punches and kicks, along with wrestling-style throws and takedowns.',
      },
    ],
  },
  recognitions: {
    heading: 'Affiliations & Recognitions',
    demoNote:
      'Illustrative demo records — official affiliations and certificates will be listed after verification.',
    viewLabel: 'View Certificate',
    items: [
      {
        title: 'Affiliation Certificate (Demo)',
        issuer: 'Issuing authority to be verified',
        category: 'Affiliation',
        kind: 'image',
      },
      {
        title: 'Recognition Certificate (Demo)',
        issuer: 'Issuing authority to be verified',
        category: 'Recognition',
        kind: 'pdf',
      },
      {
        title: 'Championship Participation Record (Demo)',
        issuer: 'Issuing authority to be verified',
        category: 'Championship',
        kind: 'image',
      },
    ],
  },
};
export const contactContent: ContactContent = {
  intro: hero([
    'Contact Us',
    'Use the verified public contact details below or prepare an enquiry.',
    '/assets/images/association/wao-archival-team-2024.webp',
    1016,
    532,
  ]),
  secretary: {
    heading: 'Contact Information',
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
  },
  form: {
    heading: 'Send an enquiry',
    description: 'Fields marked required are validated in your browser.',
    submitLabel: 'Submit Inquiry',
    fallbackErrorMessage: 'Unable to submit your enquiry.',
    nameLabel: 'Your name *',
    emailLabel: 'Email address *',
    phoneLabel: 'Phone number *',
    topicLabel: 'Enquiry topic',
    topics: [
      { value: 'dojo-information', label: 'Dojo Information' },
      { value: 'training', label: 'Training / Learning Wushu' },
      { value: 'association', label: 'Association Information' },
      { value: 'championship', label: 'Championship Information' },
      { value: 'event', label: 'Event Information' },
      { value: 'achievements', label: 'Athlete Achievements' },
      { value: 'media', label: 'Media / Website' },
      { value: 'general', label: 'General Inquiry' },
      { value: 'other', label: 'Other' },
    ],
    trainingCentreLabel: 'Training centre',
    trainingCentrePlaceholder: 'For example, Pumas Cuttack',
    messageLabel: 'Message *',
  },
};
export const galleryContent: GalleryContent = {
  intro: hero([
    'Gallery',
    'Browse available association and championship imagery. Design visuals are identified as illustrative, not archival.',
    '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
    1200,
    900,
  ]),
  allMomentsHeading: 'All Moments',
  albumsHeading: 'Championship Gallery',
  albumsEmptyTitle: 'No albums published',
  albumsEmptyMessage: 'Photo albums will appear here when available.',
  eventsHeading: 'Events Gallery',
  videosHeading: 'Video Gallery',
  videoLabel: 'Video',
  videoUpdatingLabel: 'Video to be updated',
};
export const dojosContent: PageContents.DojosPageContent = {
  hero: hero([
    'Our Dojos',
    'Search public listings for Wushu training centres in Cuttack. Training details are shown only when confirmed.',
    '/assets/images/dojos/pumas-cuttack-training-floor.webp',
    417,
    238,
  ]),
  viewDetailsLabel: 'View Details',
  emptyTitle: 'No matching dojos',
  emptyMessage: 'Try a different search or location.',
};
export const achievementsContent: PageContents.AchievementsPageContent = {
  hero: hero([
    'Great Achievements',
    'Explore available championship records. Individual athletes and medal counts are listed only when verified.',
    '/assets/images/achievements/27th-odisha-state-championship-2019.webp',
    1200,
    395,
  ]),
  featuredLabel: 'Featured achievement',
  viewDetailsLabel: 'View Details',
  cardDetailsLabel: 'View details',
  statsNote:
    'Totals are calculated from published individual results. No verified medal results are currently available.',
  emptyTitle: 'No records in this category',
  emptyMessage: 'Verified achievements will appear here.',
};
export const newsContent: PageContents.NewsPageContent = {
  hero: hero([
    'News & Updates',
    'Official announcements and editorial updates are published here when details are verified.',
    '/assets/images/events/32nd-odisha-state-championship-2026.webp',
    415,
    250,
  ]),
  announcementsHeading: 'Official Announcements',
  announcementHeadings: ['Reference No', 'Title', 'Published Date', 'View'],
  updatingLabel: 'To be updated',
  announcementsEmptyMessage: 'No current announcement has been confirmed for publication.',
  articlesEmptyTitle: 'No articles match these filters',
  articlesEmptyMessage: 'Try another year. Verified news will appear here.',
  readArticleLabel: 'Read Article',
  videosHeading: 'Highlight Videos',
  videoUpdatingLabel: 'Video to be updated',
  videosEmptyMessage: 'No verified highlight videos are available.',
};
export const eventsContent: PageContents.EventsPageContent = {
  hero: hero([
    'Events',
    'Browse confirmed association events. Calendar entries are derived from published event dates.',
    '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
    1200,
    900,
  ]),
  directoryHeading: 'Event Directory',
  viewDetailsLabel: 'View Details',
  emptyDateTitle: 'No events on this date',
  emptyDateMessage: 'No verified events are published for {date}.',
  directoryEmptyTitle: 'No events match this search',
  directoryEmptyMessage:
    'Try a different search or category. Verified event dates will appear here.',
};
export const faqsIntro = t(
  'Frequently asked questions',
  'Browse common topics or prepare a question for the Association.',
);
export const detailIntros: PageContents.DetailPageIntros = {
  dojo: t(
    'Dojo details',
    'Public listing information. Instructor and coach names are not displayed.',
  ),
  achievement: t('Record details', 'Only verified event information is shown.'),
  album: t('Album details', 'A selection of available association and championship photographs.'),
  event: t(
    'Event details',
    'Dates, venue details, and sub-events are listed only after confirmation.',
  ),
  news: t(
    'Association update',
    'Verified editorial content from the Cuttack District Wushu Association.',
  ),
  video: t('Video view', 'Watch association videos when a verified YouTube source is available.'),
  subEvent: t(
    'Sub-event details',
    'Competition divisions and session information appear when confirmed.',
  ),
};
