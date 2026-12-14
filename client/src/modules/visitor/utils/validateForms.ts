export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  question?: string;
}

// Single source for form field limits; the Milestone 2 backend Zod schemas must mirror these values.
// Phone has no input in the current forms yet; its limit is reserved for the enquiry schema.
export const FORM_FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 20,
  message: 2000,
  question: 2000,
} as const;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateEnquiry(values: {
  name: string;
  email: string;
  message: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  else if (values.name.length > FORM_FIELD_LIMITS.name)
    errors.name = `Please keep your name to ${FORM_FIELD_LIMITS.name} characters or fewer.`;
  if (values.email.length > FORM_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${FORM_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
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
