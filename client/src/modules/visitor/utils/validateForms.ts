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
} as const;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidIndianMobile(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, '').replace(/^\+/, '');
  const national = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(national);
}

export function validateEnquiry(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  trainingCentre?: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  else if (values.name.length > FORM_FIELD_LIMITS.name)
    errors.name = `Please keep your name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (values.email.length > FORM_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${FORM_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  const phone = values.phone?.trim() ?? '';
  if (phone.length > FORM_FIELD_LIMITS.phone)
    errors.phone = `Please keep your phone number to ${FORM_FIELD_LIMITS.phone} characters or fewer.`;
  else if (!phone) errors.phone = 'Enter your phone number.';
  else if (!isValidIndianMobile(phone)) errors.phone = 'Enter a valid Indian mobile number.';
  if (values.message.trim().length < 10) errors.message = 'Please provide at least 10 characters.';
  else if (values.message.length > FORM_FIELD_LIMITS.message)
    errors.message = `Please keep your message to ${FORM_FIELD_LIMITS.message} characters or fewer.`;
  if ((values.trainingCentre?.length ?? 0) > FORM_FIELD_LIMITS.trainingCentre)
    errors.trainingCentre = `Please keep your training centre to ${FORM_FIELD_LIMITS.trainingCentre} characters or fewer.`;
  return errors;
}

export function validateQuestion(values: {
  name: string;
  email: string;
  question: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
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
