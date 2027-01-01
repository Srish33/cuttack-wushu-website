import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '../../../shared/components/Input';
import { ROUTES } from '../../../shared/constants/routes';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { AuthApiError, getAuthContent, requestPasswordResetEmail } from '../services/authService';
import {
  AUTH_FIELD_LIMITS,
  validateForgotPasswordForm,
  type ForgotPasswordFormErrors,
} from '../utils/validateAuthForms';

export default function ForgotPasswordPage() {
  const { forgotPassword: copy } = getAuthContent();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<ForgotPasswordFormErrors>({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    setSuccessMessage('');
    const nextErrors = validateForgotPasswordForm({ email });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await requestPasswordResetEmail({ email: email.trim() });
      setSuccessMessage(response.message || copy.defaultSuccess);
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.details) setErrors(error.details as ForgotPasswordFormErrors);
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
      title={copy.title}
      subtitle={copy.subtitle}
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
      <form onSubmit={(event) => void handleSubmit(event)} noValidate className="space-y-5">
        {successMessage ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-gold bg-background-secondary px-4 py-3 font-body text-body-md text-primary"
          >
            <span
              className="material-symbols-outlined mt-0.5 text-lg text-accent-label"
              aria-hidden="true"
            >
              mark_email_read
            </span>
            <span>{successMessage}</span>
          </div>
        ) : null}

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

        <div>
          <label
            htmlFor="forgot-email"
            className="mb-1.5 block font-label text-label-lg text-primary"
          >
            {copy.emailLabel}
          </label>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            value={email}
            maxLength={AUTH_FIELD_LIMITS.email}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'forgot-email-error' : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={errors.email ? 'border-form-error focus:border-form-error' : ''}
            required
          />
          {errors.email ? (
            <p
              id="forgot-email-error"
              role="alert"
              className="mt-1.5 font-body text-body-md text-form-error"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <p className="font-body text-body-md text-secondary">{copy.note}</p>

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
    </AuthCardLayout>
  );
}
