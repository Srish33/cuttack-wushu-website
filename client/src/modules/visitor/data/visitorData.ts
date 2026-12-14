import type { VisitorContent } from '../types/content';
import { homeContent } from './homeContent';
import { aboutContent, contactContent, galleryContent } from './pageContent';

export const visitorContent: VisitorContent = {
  dojos: [
    {
      slug: 'pumas-cuttack',
      name: 'Pumas Cuttack',
      location: 'Cuttack',
      address: 'Kalyani Nagar, Kataka, Odisha 753010',
      image: '/assets/images/dojos/pumas-cuttack-training-floor.webp',
      imageWidth: 417,
      imageHeight: 238,
      description: 'A listed Wushu training centre in Cuttack.',
      scheduleStatus: 'Training days and timings are pending confirmation.',
      mapQuery: 'Pumas Cuttack, Kalyani Nagar, Kataka, Odisha 753010',
    },
  ],
  achievements: [
    {
      slug: '27th-odisha-state-championship-2019',
      title: '27th Odisha State Wushu Championship',
      year: '2019',
      image: '/assets/images/achievements/27th-odisha-state-championship-2019.webp',
      imageWidth: 1200,
      imageHeight: 395,
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '19th-sub-junior-national-2019',
      title: '19th Sub-Junior National Wushu Championship',
      year: '2019',
      image: '/assets/images/achievements/19th-sub-junior-national-2019.webp',
      imageWidth: 1052,
      imageHeight: 774,
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '18th-junior-national-chandigarh',
      title: '18th Junior National Wushu Championship, Chandigarh',
      year: 'Year not verified',
      image: '/assets/images/achievements/18th-junior-national-chandigarh.webp',
      imageWidth: 206,
      imageHeight: 206,
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '25th-sub-junior-national-2025-26',
      title: '25th Sub-Junior National Wushu Championship',
      year: '2025–26',
      image: '/assets/images/achievements/25th-sub-junior-national-2025-26.webp',
      imageWidth: 1200,
      imageHeight: 1599,
      description: 'Event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
  ],
  news: [
    {
      slug: '32nd-odisha-state-championship',
      title: '32nd Odisha State Wushu Championship',
      dateLabel: 'Publication date pending',
      image: '/assets/images/events/32nd-odisha-state-championship-2026.webp',
      imageWidth: 415,
      imageHeight: 250,
      category: 'Championship',
      summary: 'Verified event details and results will be published when confirmed.',
    },
  ],
  events: [],
  albums: [
    {
      slug: 'championship-moments',
      title: 'Championship Moments',
      image: '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
      imageWidth: 1200,
      imageHeight: 900,
      description: 'Association and championship photographs from the local collection.',
      photos: [
        {
          src: '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
          width: 1200,
          height: 900,
          alt: '30th Odisha State Wushu Championship, 2024',
        },
        {
          src: '/assets/images/gallery/sanda-bout-winner-blue.webp',
          width: 720,
          height: 960,
          alt: 'Sanda bout competitor in blue',
        },
        {
          src: '/assets/images/gallery/sanda-bout-winner-red.webp',
          width: 720,
          height: 960,
          alt: 'Sanda bout competitor in red',
        },
        {
          src: '/assets/images/achievements/19th-sub-junior-national-2019.webp',
          width: 1052,
          height: 774,
          alt: '19th Sub-Junior National Wushu Championship, 2019',
        },
        {
          src: '/assets/images/achievements/25th-sub-junior-national-2025-26.webp',
          width: 1200,
          height: 1599,
          alt: '25th Sub-Junior National Wushu Championship, 2025–26',
        },
        {
          src: '/assets/images/wushu/taolu-aerial-flying-kick.webp',
          width: 1200,
          height: 656,
          alt: 'Illustrative Wushu aerial technique design visual',
        },
        {
          src: '/assets/images/athletes/taolu-national-games-2025.webp',
          width: 225,
          height: 225,
          alt: 'Taolu at the 38th National Games, 2025',
        },
      ],
    },
  ],
  videos: [
    {
      slug: 'wushu-highlights',
      title: 'Wushu Highlights',
      description: 'A verified association video has not been supplied yet.',
      videoId: null,
    },
  ],
  faqs: [
    {
      topic: 'About Wushu',
      question: 'What is Wushu?',
      answer:
        'Wushu is a Chinese martial art and sport with two broad competition disciplines: Taolu routines and Sanda combat.',
    },
    {
      topic: 'Taolu and Sanda',
      question: 'What is the difference between Taolu and Sanda?',
      answer:
        'Taolu is the performance of choreographed martial arts routines. Sanda is a full-contact combat sport.',
    },
    {
      topic: 'Training Centres',
      question: 'Where can I find a listed training centre?',
      answer:
        'Pumas Cuttack is listed in Kalyani Nagar, Kataka, Odisha 753010. Please use the Contact page to confirm current availability and timings.',
    },
    {
      topic: 'Championships and Events',
      question: 'Where can I find event dates?',
      answer: 'Confirmed public dates will be added to the Events calendar when available.',
    },
    {
      topic: 'Association Information',
      question: 'How can I contact the Association?',
      answer: 'Use the Contact page to view verified contact information and send an enquiry.',
    },
  ],
  home: homeContent,
  about: aboutContent,
  contact: contactContent,
  gallery: galleryContent,
};
