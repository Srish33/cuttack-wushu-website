import type { AboutContent, ContactContent, GalleryContent } from '../types/content';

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
  intro: {
    title: 'Contact Us',
    description: 'Use the verified public contact details below or prepare an enquiry.',
  },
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
  intro: {
    title: 'Gallery',
    description:
      'Browse available association and championship imagery. Design visuals are identified as illustrative, not archival.',
  },
  allMomentsHeading: 'All Moments',
  albumsHeading: 'Championship Gallery',
  albumsEmptyTitle: 'No albums published',
  albumsEmptyMessage: 'Photo albums will appear here when available.',
  eventsHeading: 'Events Gallery',
  videosHeading: 'Video Gallery',
  videoLabel: 'Video',
};
