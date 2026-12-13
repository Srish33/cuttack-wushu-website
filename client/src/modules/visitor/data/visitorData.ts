import type { VisitorContent } from '../types/content';

export const visitorContent: VisitorContent = {
  dojos: [
    {
      slug: 'pumas-cuttack',
      name: 'Pumas Cuttack',
      location: 'Cuttack',
      address: 'Kalyani Nagar, Kataka, Odisha 753010',
      image: '/assets/images/dojos/pumas-cuttack-training-floor.jpg',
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
      image: '/assets/images/achievements/27th-odisha-state-championship-2019.jpg',
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '19th-sub-junior-national-2019',
      title: '19th Sub-Junior National Wushu Championship',
      year: '2019',
      image: '/assets/images/achievements/19th-sub-junior-national-2019.jpg',
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '18th-junior-national-chandigarh',
      title: '18th Junior National Wushu Championship, Chandigarh',
      year: 'Year not verified',
      image: '/assets/images/achievements/18th-junior-national-chandigarh.png',
      description: 'Archival event image. Individual results are pending verification.',
      discipline: 'Unspecified',
      medal: null,
    },
    {
      slug: '25th-sub-junior-national-2025-26',
      title: '25th Sub-Junior National Wushu Championship',
      year: '2025–26',
      image: '/assets/images/achievements/25th-sub-junior-national-2025-26.webp',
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
      image: '/assets/images/events/32nd-odisha-state-championship-2026.png',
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
      description: 'Association and championship photographs from the local collection.',
      photos: [
        '/assets/images/gallery/30th-odisha-state-championship-2024.webp',
        '/assets/images/gallery/sanda-bout-winner-blue.jpg',
        '/assets/images/gallery/sanda-bout-winner-red.jpg',
        '/assets/images/achievements/19th-sub-junior-national-2019.jpg',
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
};
