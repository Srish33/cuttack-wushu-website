import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';
import { Input } from '../../../shared/components/Input';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { PasswordField } from '../components/PasswordField';
import { AuthApiError, getAuthContent, registerWithPassword } from '../services/authService';
import {
  AUTH_FIELD_LIMITS,
  validateRegisterForm,
  type RegisterFormErrors,
} from '../utils/validateAuthForms';

interface RegistrationSetting {
  allowed: boolean;
}

export default function RegisterPage() {
  const { register: copy } = getAuthContent();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadRegistration() {
      try {
        const res = await fetch('/api/v1/settings/registration');
        if (!res.ok) return;
        const data = (await res.json()) as RegistrationSetting;
        if (!cancelled) setAllowed(data.allowed);
      } catch {
        if (!cancelled) setAllowed(false);
      }
    }
    void loadRegistration();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    const nextErrors = validateRegisterForm({ fullName, email, password, confirmPassword });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerWithPassword({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });
      setCompleted(true);
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.details) setErrors(error.details as RegisterFormErrors);
        setFormError(error.message);
      } else {
        setFormError(copy.genericError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const disabled = allowed === false;

  return (
    <AuthCardLayout
      eyebrow={copy.eyebrow}
      title={completed ? copy.successTitle : copy.title}
      subtitle={
        completed
          ? copy.successMessage
          : disabled
            ? 'Registration is currently disabled.'
            : copy.subtitle
      }
      footer={
        !completed ? (
          <Link
            to={ROUTES.ADMIN_LOGIN}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-accent-label underline underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span aria-hidden="true">←</span>
            {copy.backToLoginLink}
          </Link>
        ) : null
      }
    >
      {disabled ? (
        <div className="space-y-4">
          <p className="font-body text-body-md text-secondary">
            Registration is currently disabled. Please contact the association administrator.
          </p>
          <Link
            to={ROUTES.ADMIN_LOGIN}
            className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-button-primary px-6 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copy.backToLoginLink}
          </Link>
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
      ) : allowed === null ? (
        <div role="status" className="flex flex-col items-center gap-3 py-6 text-center">
          <span
            className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent"
            aria-hidden="true"
          />
          <p className="font-body text-body-md text-secondary">Loading...</p>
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

          <div>
            <label
              htmlFor="register-full-name"
              className="mb-1.5 block font-label text-label-lg text-primary"
            >
              {copy.fullNameLabel}
            </label>
            <Input
              id="register-full-name"
              type="text"
              autoComplete="name"
              placeholder={copy.fullNamePlaceholder}
              value={fullName}
              maxLength={100}
              aria-invalid={errors.fullName ? 'true' : undefined}
              aria-describedby={errors.fullName ? 'register-full-name-error' : undefined}
              onChange={(event) => {
                setFullName(event.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              className={`bg-background-secondary ${errors.fullName ? 'border-form-error focus:border-form-error' : ''}`}
              required
            />
            {errors.fullName ? (
              <p
                id="register-full-name-error"
                role="alert"
                className="mt-1.5 font-body text-body-md text-form-error"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block font-label text-label-lg text-primary"
            >
              {copy.emailLabel}
            </label>
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              value={email}
              maxLength={AUTH_FIELD_LIMITS.email}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'register-email-error' : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className={`bg-background-secondary ${errors.email ? 'border-form-error focus:border-form-error' : ''}`}
              required
            />
            {errors.email ? (
              <p
                id="register-email-error"
                role="alert"
                className="mt-1.5 font-body text-body-md text-form-error"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <PasswordField
            id="register-password"
            label={copy.passwordLabel}
            placeholder={copy.passwordPlaceholder}
            hint={copy.passwordHint}
            autoComplete="new-password"
            value={password}
            maxLength={AUTH_FIELD_LIMITS.passwordMax}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            error={errors.password}
            required
          />

          <PasswordField
            id="register-confirm-password"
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
