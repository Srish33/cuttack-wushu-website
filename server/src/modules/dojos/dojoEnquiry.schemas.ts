import { z } from 'zod';
import {
  isMeaningfulText,
  isValidContactInfo,
  isValidEmail,
  isValidIndianMobile,
} from '../../shared/validation/formValidation.js';

// Limits mirror FORM_FIELD_LIMITS on the frontend (AGENTS.md section 6).
const nameField = (label: string) =>
  z
    .string()
    .refine((value) => isMeaningfulText(value), `Enter ${label}.`)
    .refine((value) => value.length <= 100, 'Please keep this field to 100 characters or fewer.');

export const dojoEnquirySchema = z.object({
  fullName: nameField('your full name'),
  email: z
    .string()
    .max(254, 'Please keep your email to 254 characters or fewer.')
    .refine(isValidEmail, 'Enter a valid email address.'),
  phone: z
    .string()
    .max(20, 'Please keep your phone number to 20 characters or fewer.')
    .refine((value) => value.trim().length > 0, 'Enter your phone number.')
    .refine(isValidIndianMobile, 'Enter a valid mobile number.'),
  subject: nameField('a subject'),
  dojoName: nameField('the dojo name'),
  location: z
    .string()
    .refine((value) => isMeaningfulText(value), 'Enter the location.')
    .refine(
      (value) => value.length <= 200,
      'Please keep your location to 200 characters or fewer.',
    ),
  website: z
    .string()
    .max(254, 'Please keep your website to 254 characters or fewer.')
    .refine(
      (value) => value.trim() === '' || value.startsWith('https://'),
      'Enter a valid website URL starting with https://.',
    ),
  contactInfo: z
    .string()
    .max(254, 'Please keep your contact information to 254 characters or fewer.')
    .refine(isValidContactInfo, 'Enter a valid mobile number or email address.'),
  description: z
    .string()
    .max(500, 'Please keep your description to 500 characters or fewer.')
    .optional()
    .default(''),
  message: z
    .string()
    .min(10, 'Please provide at least 10 characters.')
    .max(2000, 'Please keep your message to 2000 characters or fewer.'),
});
