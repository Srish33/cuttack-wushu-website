import type { ContactContent } from '../types/contact';
import { hero } from './pageHero';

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
    phoneLabel: '+91 90000 00006',
    phoneHref: 'tel:+919000000006',
    emailLabel: 'prasadnayak2941@gmail.com',
    emailHref: 'mailto:prasadnayak2941@gmail.com',
  },
  associationContactLabel: 'Contact the association',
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
