import { useState, type FormEvent } from 'react';
import { AuthApiError, getAuthContent, submitChangePassword } from '../services/authService';
import {
  AUTH_FIELD_LIMITS,
  validateChangePasswordForm,
  type ChangePasswordFormErrors,
} from '../utils/validateAuthForms';
import { PasswordField } from './PasswordField';

export function ChangePasswordPanel() {
  const { authenticated: copy } = getAuthContent();
  const [open, setOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<ChangePasswordFormErrors>({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    setSuccessMessage('');
    const nextErrors = validateChangePasswordForm({
      currentPassword,
      newPassword,
      confirmPassword,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await submitChangePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccessMessage(response.message || copy.changePasswordSuccess);
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.details) setErrors(error.details as ChangePasswordFormErrors);
        setFormError(error.message);
      } else {
        setFormError(copy.changePasswordError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) {
    return (
      <div className="space-y-3">
        {successMessage ? (
          <div
            role="status"
            className="rounded-md border border-gold bg-background-secondary px-4 py-3 font-body text-body-md text-primary"
          >
            {successMessage}
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setSuccessMessage('');
            setOpen(true);
          }}
          className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-md border border-default bg-background-primary px-4 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            lock_reset
          </span>
          {copy.changePasswordOpenLabel}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="space-y-4 rounded-md border border-default bg-background-primary p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-title text-title-md text-primary">{copy.changePasswordHeading}</h2>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setErrors({});
            setFormError('');
          }}
          className="font-label text-label-md text-accent-label underline underline-offset-4 hover:text-primary"
        >
          {copy.changePasswordCancelLabel}
        </button>
      </div>

      {formError ? (
        <div
          role="alert"
          className="rounded-md border border-form-error bg-surface px-3 py-2.5 font-body text-body-md text-form-error"
        >
          {formError}
        </div>
      ) : null}

      {successMessage ? (
        <div
          role="status"
          className="rounded-md border border-gold bg-surface px-3 py-2.5 font-body text-body-md text-primary"
        >
          {successMessage}
        </div>
      ) : null}

      <PasswordField
        id="change-current-password"
        label={copy.currentPasswordLabel}
        placeholder={copy.currentPasswordPlaceholder}
        value={currentPassword}
        maxLength={AUTH_FIELD_LIMITS.passwordMax}
        autoComplete="current-password"
        onChange={(event) => {
          setCurrentPassword(event.target.value);
          if (errors.currentPassword)
            setErrors((prev) => ({ ...prev, currentPassword: undefined }));
        }}
        error={errors.currentPassword}
        required
      />

      <PasswordField
        id="change-new-password"
        label={copy.newPasswordLabel}
        placeholder={copy.newPasswordPlaceholder}
        value={newPassword}
        maxLength={AUTH_FIELD_LIMITS.passwordMax}
        autoComplete="new-password"
        onChange={(event) => {
          setNewPassword(event.target.value);
          if (errors.newPassword) setErrors((prev) => ({ ...prev, newPassword: undefined }));
        }}
        error={errors.newPassword}
        required
      />

      <PasswordField
        id="change-confirm-password"
        label={copy.confirmPasswordLabel}
        placeholder={copy.confirmPasswordPlaceholder}
        value={confirmPassword}
        maxLength={AUTH_FIELD_LIMITS.passwordMax}
        autoComplete="new-password"
        onChange={(event) => {
          setConfirmPassword(event.target.value);
          if (errors.confirmPassword)
            setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
        }}
        error={errors.confirmPassword}
        required
      />

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-[46px] w-full items-center justify-center rounded-md bg-button-primary px-5 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? copy.changePasswordSubmittingLabel : copy.changePasswordSubmitLabel}
      </button>
    </form>
  );
}
