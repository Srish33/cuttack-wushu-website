import { z } from 'zod';
import { isMeaningfulText, isValidEmail } from '../../shared/validation/formValidation.js';

// Limits mirror FORM_FIELD_LIMITS on the frontend (AGENTS.md section 6).
export const enquirySchema = z.object({
  name: z
    .string()
    .refine((value) => isMeaningfulText(value), 'Enter your name.')
    .refine((value) => value.length <= 100, 'Please keep your name to 100 characters or fewer.'),
  email: z
    .string()
    .max(254, 'Please keep your email to 254 characters or fewer.')
    .refine(isValidEmail, 'Enter a valid email address.'),
  phone: z.string().max(20, 'Please keep your phone number to 20 characters or fewer.').optional(),
  message: z
    .string()
    .min(10, 'Please provide at least 10 characters.')
    .max(2000, 'Please keep your message to 2000 characters or fewer.'),
  topic: z.string().max(100).optional(),
  trainingCentre: z.string().max(100).optional(),
});
