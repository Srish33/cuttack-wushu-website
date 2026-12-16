import type { FooterContent } from '../types/siteIdentity';

// Verified profile URLs are not yet published; entries stay link-free until official URLs exist.
export const footerContent: FooterContent = {
  exploreHeading: 'Explore',
  exploreLinks: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Dojos', href: '/dojos' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'News', href: '/news' },
    { label: 'Events', href: '/events' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'FAQs', href: '/faqs' },
  ],
  contactHeading: 'Get in touch',
  contactLinkLabel: 'Contact the Association →',
  contactLinkHref: '/contact',
  socialHeading: 'Social media',
  socialLinks: [
    { label: 'Instagram', url: '' },
    { label: 'Facebook', url: '' },
    { label: 'X', url: '' },
    { label: 'YouTube', url: '' },
  ],
  rightsReservedLabel: 'All rights reserved.',
};
