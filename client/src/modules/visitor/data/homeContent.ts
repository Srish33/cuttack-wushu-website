import type { HomeContent } from '../types/content';

export const homeContent: HomeContent = {
  liveUpdateNotices: [
    'Pumas Cuttack is listed in Kalyani Nagar, Kataka, Odisha 753010.',
    'Verified contact details are available on the Contact page.',
    'No current announcement has been confirmed for publication.',
  ],
  hero: {
    title: 'Discipline in motion',
    description:
      'From a first training session to the competition floor. Discover Wushu in Cuttack.',
    image: '/assets/images/wushu/cdwa-hero-barabati-backdrop.webp',
    imageWidth: 1600,
    imageHeight: 893,
    imageAlt: '',
    buttons: [
      { label: 'Explore dojos', href: '/dojos', variant: 'outline' },
      { label: 'Explore wushu', href: '/#about-wushu', variant: 'light' },
      { label: 'Explore events', href: '/events', variant: 'primary' },
    ],
  },
  about: {
    image: '/assets/images/association/wao-archival-team-2024.webp',
    imageWidth: 1016,
    imageHeight: 532,
    imageAlt: 'Archival Wushu Association of Orissa team photograph',
    heading: 'Who We Are',
    paragraphs: [
      'The Cuttack District Wushu Association is dedicated to promoting and supporting the development of Wushu in Cuttack, Odisha.',
    ],
    readMoreLabel: 'Know More',
    readMoreHref: '/about',
  },
  wushu: {
    heading: 'What is Wushu?',
    description:
      'Wushu is a Chinese martial art and modern combat sport that combines traditional martial arts techniques with athletic performance. It encompasses a range of movements involving punches, kicks, stances, jumps, balance, coordination and controlled combat techniques. Wushu is practised in different disciplines, including Taolu and Sanda.',
    exploreLabel: 'Learn more about Wushu →',
    exploreHref: '/about#about-wushu',
  },
  dojosIntro: {
    title: 'Explore Dojos',
    description:
      'Listed Wushu training centres in Cuttack. Discipline focus and timings are shown only when verified.',
    disciplineLabel: 'Discipline focus',
    cardLinkLabel: 'View Details',
    emptyTitle: 'No listed training centres',
    emptyMessage: 'Verified dojo information will appear here.',
  },
  faqBand: {
    heading: 'FAQs',
    text: 'Answers about Wushu, training centres, events and achievements.',
    linkLabel: 'View all FAQs →',
    linkHref: '/faqs',
    cardTitle: 'Contact Us',
    cardText: 'Send an enquiry or view verified association contact details on the Contact page.',
    cardLinkLabel: 'Contact Us →',
    cardLinkHref: '/contact',
  },
  highlights: {
    featuredAchievements: {
      heading: 'Featured Achievement',
      viewDetailsLabel: 'View Details',
      medalPendingText: 'Verified athlete and medal details are pending publication.',
      emptyTitle: 'No achievement records',
      emptyMessage: 'Verified results will be published here.',
    },
    latestNews: {
      eyebrow: 'NEWS',
      linkLabel: 'Visit newsroom →',
      linkHref: '/news',
      readLabel: 'Read Article',
      emptyTitle: 'No news published',
      emptyMessage: 'Verified association updates will appear here.',
    },
    upcomingEvents: {
      heading: 'Upcoming Events',
      linkLabel: 'Open events calendar →',
      linkHref: '/events',
      viewDetailsLabel: 'View Details',
      venuePendingLabel: 'Venue to be confirmed',
      emptyMessage: 'No verified upcoming event dates are available yet.',
      demoNote:
        'Illustrative demo events shown below — not official announcements. Confirmed events will replace these previews.',
      demoItems: [
        {
          title: 'Illustrative State Wushu Championship',
          dateLabel: 'Date to be announced',
          venueLabel: 'Demonstration venue — to be confirmed',
          description:
            'Placeholder preview for upcoming championship listings once dates are verified.',
          category: 'Championship',
        },
        {
          title: 'Illustrative Training and Grading Camp',
          dateLabel: 'Date to be announced',
          venueLabel: 'Demonstration venue — to be confirmed',
          description: 'Placeholder preview for association training activities.',
          category: 'Training',
        },
        {
          title: 'Illustrative Sanda Trials',
          dateLabel: 'Date to be announced',
          venueLabel: 'Demonstration venue — to be confirmed',
          description: 'Placeholder preview for Sanda selection trials once scheduled.',
          category: 'Sanda',
        },
      ],
    },
    testimonials: {
      heading: 'Testimonials',
      items: [
        {
          name: 'Ananya Demo',
          role: 'Athlete (Demo)',
          quote:
            'Training locally helped me build balance, discipline and confidence step by step.',
        },
        {
          name: 'Rohan Demo',
          role: 'Athlete (Demo)',
          quote:
            'Learning both Taolu routines and Sanda made my practice feel complete and exciting.',
        },
        {
          name: 'Priya Demo',
          role: 'Parent (Demo)',
          quote:
            'The structured sessions and supportive coaching encouraged regular, focused practice.',
        },
      ],
    },
    photoJournal: {
      heading: 'Wushu in Frame',
      linkLabel: 'Explore gallery →',
      linkHref: '/gallery',
      imageAlt: 'Wushu association gallery photograph',
    },
    partners: {
      heading: 'Partners & Sponsors',
      items: [
        { name: 'India', image: '/assets/images/sponsers/india.webp' },
        { name: 'IOC', image: '/assets/images/sponsers/ioc.webp' },
        { name: 'SAI', image: '/assets/images/sponsers/sai.webp' },
        {
          name: 'Sports and Yoga Department',
          image: '/assets/images/sponsers/Sports and Yoga dept.webp',
        },
        { name: 'Wushu India', image: '/assets/images/sponsers/wushu india.webp' },
        { name: 'Wushu International', image: '/assets/images/sponsers/wushu international.webp' },
      ],
    },
  },
};
