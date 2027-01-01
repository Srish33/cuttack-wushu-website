import { z } from 'zod';

const permissionIdSchema = z.string().trim().min(1);

export const roleCreateSchema = z.object({
  name: z.string().trim().min(2, 'Role name is too short.').max(80, 'Role name is too long.'),
  description: z.string().trim().max(500, 'Description is too long.').optional().default(''),
  status: z.enum(['active', 'hidden']).optional().default('active'),
  permissions: z.array(permissionIdSchema).max(200).optional().default([]),
});

export const roleUpdateSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(500).optional(),
  status: z.enum(['active', 'hidden']).optional(),
  permissions: z.array(permissionIdSchema).max(200).optional(),
});

export const adminCreateSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter a full name.').max(100, 'Name is too long.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter an email address.')
    .max(254, 'Email is too long.')
    .transform((value) => value.toLowerCase()),
  password: z
    .string()
    .min(12, 'Password must be at least 12 characters long.')
    .max(128, 'Password is too long.'),
  roleId: z.string().trim().nullable().optional(),
  isActive: z.boolean().optional().default(true),
});

export const adminUpdateSchema = z.object({
  fullName: z.string().trim().min(1).max(100).optional(),
  email: z
    .string()
    .trim()
    .min(1)
    .max(254)
    .transform((value) => value.toLowerCase())
    .optional(),
  roleId: z.string().trim().nullable().optional(),
  isActive: z.boolean().optional(),
});

export const resetPasswordBodySchema = z.object({
  newPassword: z
    .string()
    .min(12, 'Password must be at least 12 characters long.')
    .max(128, 'Password is too long.'),
});

export const approveRegistrationSchema = z.object({
  roleId: z.string().trim().min(1, 'A role is required to approve a registration.'),
});

export const rejectRegistrationSchema = z.object({
  reason: z.string().trim().max(500, 'Reason is too long.').optional().default(''),
});
