import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { PasswordField } from '../components/PasswordField';
import {
  AuthApiError,
  getAuthContent,
  submitResetPassword,
  verifyResetToken,
} from '../services/authService';
import {
  AUTH_FIELD_LIMITS,
  validateResetPasswordForm,
  type ResetPasswordFormErrors,
} from '../utils/validateAuthForms';

type TokenState = 'validating' | 'valid' | 'invalid';

export default function ResetPasswordPage() {
  const { resetPassword: copy } = getAuthContent();
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') ?? '').trim();

  const [verification, setVerification] = useState<{
    token: string;
    state: TokenState;
    error: string;
  }>({
    token: '',
    state: 'validating',
    error: copy.invalidMessage,
  });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<ResetPasswordFormErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const tokenState: TokenState = !token
    ? 'invalid'
    : verification.token === token
      ? verification.state
      : 'validating';
  const tokenError = !token ? copy.invalidMessage : verification.error;

  useEffect(() => {
    if (!token) return;

    let active = true;
    verifyResetToken(token)
      .then(() => {
        if (!active) return;
        setVerification({ token, state: 'valid', error: '' });
      })
      .catch((error: unknown) => {
        if (!active) return;
        setVerification({
          token,
          state: 'invalid',
          error: error instanceof AuthApiError ? error.message : copy.invalidMessage,
        });
      });

    return () => {
      active = false;
    };
  }, [copy.invalidMessage, token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || tokenState !== 'valid') return;

    setFormError('');
    const nextErrors = validateResetPasswordForm({ newPassword, confirmPassword });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitResetPassword({ token, newPassword, confirmPassword });
      setNewPassword('');
      setConfirmPassword('');
      setCompleted(true);
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.code === 'INVALID_RESET_TOKEN') {
          setVerification({ token, state: 'invalid', error: error.message });
          return;
        }
        if (error.details) setErrors(error.details as ResetPasswordFormErrors);
        setFormError(error.message);
      } else {
        setFormError(copy.genericError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCardLayout
      eyebrow={copy.eyebrow}
      title={
        completed ? copy.successTitle : tokenState === 'invalid' ? copy.invalidTitle : copy.title
      }
      subtitle={
        completed ? copy.successMessage : tokenState === 'invalid' ? tokenError : copy.subtitle
      }
      footer={
        <Link
          to={ROUTES.ADMIN_LOGIN}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-accent-label underline underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span aria-hidden="true">←</span>
          {copy.backToLoginLink}
        </Link>
      }
    >
      {tokenState === 'validating' ? (
        <div role="status" className="flex flex-col items-center gap-3 py-6 text-center">
          <span
            className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent"
            aria-hidden="true"
          />
          <p className="font-body text-body-md text-secondary">{copy.validatingLabel}</p>
        </div>
      ) : completed ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-background-secondary text-accent-label">
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              check_circle
            </span>
          </div>
          <Link
            to={ROUTES.ADMIN_LOGIN}
            className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-button-primary px-6 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copy.backToLoginLink}
          </Link>
        </div>
      ) : tokenState === 'invalid' ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-background-secondary text-form-error">
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              link_off
            </span>
          </div>
          <Link
            to={ROUTES.ADMIN_FORGOT_PASSWORD}
            className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-button-primary px-6 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copy.requestNewLinkLabel}
          </Link>
        </div>
      ) : (
        <form onSubmit={(event) => void handleSubmit(event)} noValidate className="space-y-5">
          {formError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-md border border-form-error bg-background-primary px-4 py-3 font-body text-body-md text-form-error"
            >
              <span className="material-symbols-outlined mt-0.5 text-lg" aria-hidden="true">
                error
              </span>
              <span>{formError}</span>
            </div>
          ) : null}

          <PasswordField
            id="reset-new-password"
            label={copy.newPasswordLabel}
            placeholder={copy.newPasswordPlaceholder}
            hint={copy.passwordHint}
            autoComplete="new-password"
            value={newPassword}
            maxLength={AUTH_FIELD_LIMITS.passwordMax}
            onChange={(event) => {
              setNewPassword(event.target.value);
              if (errors.newPassword) setErrors((prev) => ({ ...prev, newPassword: undefined }));
            }}
            error={errors.newPassword}
            required
          />

          <PasswordField
            id="reset-confirm-password"
            label={copy.confirmPasswordLabel}
            placeholder={copy.confirmPasswordPlaceholder}
            autoComplete="new-password"
            value={confirmPassword}
            maxLength={AUTH_FIELD_LIMITS.passwordMax}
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
            className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-md bg-button-primary px-6 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                  aria-hidden="true"
                />
                {copy.submittingLabel}
              </>
            ) : (
              copy.submitLabel
            )}
          </button>
        </form>
      )}
    </AuthCardLayout>
  );
}
