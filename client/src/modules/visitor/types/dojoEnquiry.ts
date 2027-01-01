export interface DojoEnquiryContent {
  featuredCtaLabel: string;
  viewAllLabel: string;
  showLessLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  subjectLabel: string;
  subjectValue: string;
  dojoInfoHeading: string;
  dojoNameLabel: string;
  dojoNamePlaceholder: string;
  locationLabel: string;
  locationPlaceholder: string;
  websiteLabel: string;
  websitePlaceholder: string;
  contactInfoLabel: string;
  contactInfoPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  cancelLabel: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  closeLabel: string;
  fallbackErrorMessage: string;
}

export interface DojoEnquiryValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  dojoName: string;
  location: string;
  website: string;
  contactInfo: string;
  description: string;
  message: string;
}

export type DojoEnquiryErrors = Partial<Record<keyof DojoEnquiryValues, string>>;
