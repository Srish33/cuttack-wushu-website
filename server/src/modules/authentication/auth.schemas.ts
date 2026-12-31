import { z } from 'zod';
import { isValidEmail } from '../../shared/validation/formValidation.js';

/** Mirrored identically by client AUTH_FIELD_LIMITS in validateAuthForms.ts. */
export const AUTH_FIELD_LIMITS = {
  email: 254,
  passwordMin: 12,
  passwordMax: 128,
  resetTokenLength: 64,
} as const;

const emailSchema = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .max(
    AUTH_FIELD_LIMITS.email,
    `Please keep your email to ${AUTH_FIELD_LIMITS.email} characters or fewer.`,
  )
  .refine(isValidEmail, 'Enter a valid email address.')
  .transform((value) => value.toLowerCase());

const newPasswordSchema = z
  .string()
  .min(
    AUTH_FIELD_LIMITS.passwordMin,
    `Password must be at least ${AUTH_FIELD_LIMITS.passwordMin} characters long.`,
  )
  .max(
    AUTH_FIELD_LIMITS.passwordMax,
    `Please keep your password to ${AUTH_FIELD_LIMITS.passwordMax} characters or fewer.`,
  );

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, 'Enter your password.')
    .max(
      AUTH_FIELD_LIMITS.passwordMax,
      `Please keep your password to ${AUTH_FIELD_LIMITS.passwordMax} characters or fewer.`,
    ),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your full name.').max(100, 'Name is too long.'),
  email: emailSchema,
  password: newPasswordSchema,
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetTokenQuerySchema = z.object({
  token: z
    .string()
    .trim()
    .regex(/^[a-f0-9]{64}$/, 'This password reset link is invalid or has expired.'),
});

export const resetPasswordSchema = z
  .object({
    token: z
      .string()
      .trim()
      .regex(/^[a-f0-9]{64}$/, 'This password reset link is invalid or has expired.'),
    newPassword: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Confirm your new password.'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, 'Enter your current password.')
      .max(AUTH_FIELD_LIMITS.passwordMax),
    newPassword: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Confirm your new password.'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'Choose a new password that differs from your current password.',
    path: ['newPassword'],
  });
