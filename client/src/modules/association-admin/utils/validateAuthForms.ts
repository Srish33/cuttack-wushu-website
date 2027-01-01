/** Mirrored identically by server AUTH_FIELD_LIMITS in auth.schemas.ts. */
export const AUTH_FIELD_LIMITS = {
  email: 254,
  passwordMin: 12,
  passwordMax: 128,
} as const;

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export interface ForgotPasswordFormErrors {
  email?: string;
}

export interface ResetPasswordFormErrors {
  newPassword?: string;
  confirmPassword?: string;
}

export interface ChangePasswordFormErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateLoginForm(values: { email: string; password: string }): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const email = values.email.trim();
  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > AUTH_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${AUTH_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';

  if (!values.password) errors.password = 'Enter your password.';
  else if (values.password.length > AUTH_FIELD_LIMITS.passwordMax)
    errors.password = `Please keep your password to ${AUTH_FIELD_LIMITS.passwordMax} characters or fewer.`;
  return errors;
}

export function validateForgotPasswordForm(values: { email: string }): ForgotPasswordFormErrors {
  const errors: ForgotPasswordFormErrors = {};
  const email = values.email.trim();
  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > AUTH_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${AUTH_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  return errors;
}

export function validateResetPasswordForm(values: {
  newPassword: string;
  confirmPassword: string;
}): ResetPasswordFormErrors {
  const errors: ResetPasswordFormErrors = {};
  if (!values.newPassword) errors.newPassword = 'Enter a new password.';
  else if (values.newPassword.length < AUTH_FIELD_LIMITS.passwordMin)
    errors.newPassword = `Password must be at least ${AUTH_FIELD_LIMITS.passwordMin} characters long.`;
  else if (values.newPassword.length > AUTH_FIELD_LIMITS.passwordMax)
    errors.newPassword = `Please keep your password to ${AUTH_FIELD_LIMITS.passwordMax} characters or fewer.`;

  if (!values.confirmPassword) errors.confirmPassword = 'Confirm your new password.';
  else if (values.newPassword !== values.confirmPassword)
    errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

export interface RegisterFormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export function validateRegisterForm(values: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) errors.fullName = 'Enter your full name.';
  else if (fullName.length > 100) errors.fullName = 'Name is too long.';

  const email = values.email.trim();
  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > AUTH_FIELD_LIMITS.email)
    errors.email = `Please keep your email to ${AUTH_FIELD_LIMITS.email} characters or fewer.`;
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';

  if (!values.password) errors.password = 'Enter your password.';
  else if (values.password.length < AUTH_FIELD_LIMITS.passwordMin)
    errors.password = `Password must be at least ${AUTH_FIELD_LIMITS.passwordMin} characters long.`;
  else if (values.password.length > AUTH_FIELD_LIMITS.passwordMax)
    errors.password = `Please keep your password to ${AUTH_FIELD_LIMITS.passwordMax} characters or fewer.`;

  if (!values.confirmPassword) errors.confirmPassword = 'Confirm your password.';
  else if (values.password !== values.confirmPassword)
    errors.confirmPassword = 'Passwords do not match.';

  return errors;
}

export function validateChangePasswordForm(values: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): ChangePasswordFormErrors {
  const errors: ChangePasswordFormErrors = validateResetPasswordForm(values);
  if (!values.currentPassword) errors.currentPassword = 'Enter your current password.';
  else if (values.currentPassword === values.newPassword && values.newPassword)
    errors.newPassword = 'Choose a new password that differs from your current password.';
  return errors;
}
