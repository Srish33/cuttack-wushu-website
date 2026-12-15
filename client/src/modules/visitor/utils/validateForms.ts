import type { DojoEnquiryErrors, DojoEnquiryValues } from '../types/dojoEnquiry';

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  question?: string;
  trainingCentre?: string;
}

// Single source for form field limits; the Milestone 2 backend Zod schemas must mirror these values.
export const FORM_FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 20,
  message: 2000,
  question: 2000,
  trainingCentre: 100,
  subject: 100,
  location: 200,
  website: 254,
  contactInfo: 254,
  description: 500,
} as const;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidIndianMobile(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, '').replace(/^\+/, '');
  const national = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(national);
}

function isMeaningfulText(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 2 || !/[A-Za-z]/.test(trimmed)) return false;
  const compact = trimmed.replace(/\s+/g, '');
  return !compact.split('').every((character) => character === compact[0]);
}

export function validateEnquiry(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  trainingCentre?: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (!isMeaningfulText(values.name)) errors.name = 'Enter your name.';
  else if (values.name.length > FORM_FIELD_LIMITS.name)
    errors.name = `Please keep your name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (values.email.length > FORM_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${FORM_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  const phone = values.phone?.trim() ?? '';
  if (phone.length > FORM_FIELD_LIMITS.phone)
    errors.phone = `Please keep your phone number to ${FORM_FIELD_LIMITS.phone} characters or fewer.`;
  else if (!phone) errors.phone = 'Enter your phone number.';
  else if (!isValidIndianMobile(phone)) errors.phone = 'Enter a valid mobile number.';
  if (values.message.trim().length < 10) errors.message = 'Please provide at least 10 characters.';
  else if (values.message.length > FORM_FIELD_LIMITS.message)
    errors.message = `Please keep your message to ${FORM_FIELD_LIMITS.message} characters or fewer.`;
  if ((values.trainingCentre?.length ?? 0) > FORM_FIELD_LIMITS.trainingCentre)
    errors.trainingCentre = `Please keep your training centre to ${FORM_FIELD_LIMITS.trainingCentre} characters or fewer.`;
  return errors;
}

function isValidWebsite(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateDojoEnquiry(values: DojoEnquiryValues): DojoEnquiryErrors {
  const errors: DojoEnquiryErrors = {};
  if (!isMeaningfulText(values.fullName)) errors.fullName = 'Enter your full name.';
  else if (values.fullName.length > FORM_FIELD_LIMITS.name)
    errors.fullName = `Please keep your full name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (values.email.length > FORM_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${FORM_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  const phone = values.phone.trim();
  if (phone.length > FORM_FIELD_LIMITS.phone)
    errors.phone = `Please keep your phone number to ${FORM_FIELD_LIMITS.phone} characters or fewer.`;
  else if (!phone) errors.phone = 'Enter your phone number.';
  else if (!isValidIndianMobile(phone)) errors.phone = 'Enter a valid mobile number.';
  if (!isMeaningfulText(values.subject)) errors.subject = 'Enter a subject.';
  else if (values.subject.length > FORM_FIELD_LIMITS.subject)
    errors.subject = `Please keep your subject to ${FORM_FIELD_LIMITS.subject} characters or fewer.`;
  if (!isMeaningfulText(values.dojoName)) errors.dojoName = 'Enter the dojo name.';
  else if (values.dojoName.length > FORM_FIELD_LIMITS.name)
    errors.dojoName = `Please keep your dojo name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (!isMeaningfulText(values.location)) errors.location = 'Enter the location.';
  else if (values.location.length > FORM_FIELD_LIMITS.location)
    errors.location = `Please keep your location to ${FORM_FIELD_LIMITS.location} characters or fewer.`;
  const website = values.website.trim();
  if (website.length > FORM_FIELD_LIMITS.website)
    errors.website = `Please keep your website to ${FORM_FIELD_LIMITS.website} characters or fewer.`;
  else if (website && !isValidWebsite(website))
    errors.website = 'Enter a valid website URL starting with https://.';
  if (values.contactInfo.length > FORM_FIELD_LIMITS.contactInfo)
    errors.contactInfo = `Please keep your contact information to ${FORM_FIELD_LIMITS.contactInfo} characters or fewer.`;
  else if (!isValidEmail(values.contactInfo) && !isValidIndianMobile(values.contactInfo.trim()))
    errors.contactInfo = 'Enter a valid mobile number or email address.';
  if (values.description.length > FORM_FIELD_LIMITS.description)
    errors.description = `Please keep your description to ${FORM_FIELD_LIMITS.description} characters or fewer.`;
  if (values.message.trim().length < 10) errors.message = 'Please provide at least 10 characters.';
  else if (values.message.length > FORM_FIELD_LIMITS.message)
    errors.message = `Please keep your message to ${FORM_FIELD_LIMITS.message} characters or fewer.`;
  return errors;
}

export function validateQuestion(values: {
  name: string;
  email: string;
  question: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (!isMeaningfulText(values.name)) errors.name = 'Enter your name.';
  else if (values.name.length > FORM_FIELD_LIMITS.name)
    errors.name = `Please keep your name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (values.email.length > FORM_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${FORM_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (values.question.trim().length < 10)
    errors.question = 'Please provide at least 10 characters.';
  else if (values.question.length > FORM_FIELD_LIMITS.question)
    errors.question = `Please keep your question to ${FORM_FIELD_LIMITS.question} characters or fewer.`;
  return errors;
}
