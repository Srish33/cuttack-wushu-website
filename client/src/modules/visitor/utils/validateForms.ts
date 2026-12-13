export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  question?: string;
}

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
  if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please provide at least 10 characters.';
  return errors;
}

export function validateQuestion(values: {
  name: string;
  email: string;
  question: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (values.question.trim().length < 10)
    errors.question = 'Please provide at least 10 characters.';
  return errors;
}
