import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Input } from '../../../shared/components/Input';
import { ROUTES } from '../../../shared/constants/routes';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { PasswordField } from '../components/PasswordField';
import { useAuth } from '../hooks/useAuth';
import { AuthApiError, getAuthContent } from '../services/authService';
import {
  AUTH_FIELD_LIMITS,
  validateLoginForm,
  type LoginFormErrors,
} from '../utils/validateAuthForms';

interface LocationState {
  from?: string;
  expired?: boolean;
}

export default function AdminLoginPage() {
  const { login, status, sessionExpired, clearSessionExpired } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;
  const redirectTarget =
    state?.from && state.from.startsWith('/admin') && state.from !== ROUTES.ADMIN_LOGIN
      ? state.from
      : ROUTES.ADMIN_HOME;

  const { login: copy } = getAuthContent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [registerAllowed, setRegisterAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadRegistration() {
      try {
        const res = await fetch('/api/v1/settings/registration');
        if (!res.ok) return;
        const data = (await res.json()) as { allowed: boolean };
        if (!cancelled) setRegisterAllowed(data.allowed);
      } catch {
        if (!cancelled) setRegisterAllowed(false);
      }
    }
    void loadRegistration();
    return () => {
      cancelled = true;
    };
  }, []);

  const showExpiredNotice = Boolean(state?.expired || sessionExpired);

  useEffect(() => {
    if (status === 'authenticated') {
      navigate(redirectTarget, { replace: true });
    }
  }, [navigate, redirectTarget, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    clearSessionExpired();
    const nextErrors = validateLoginForm({ email, password });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate(redirectTarget, { replace: true });
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.details) setErrors(error.details as LoginFormErrors);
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
      footer={<p className="font-body text-body-md text-secondary">{copy.securityNote}</p>}
    >
      <form onSubmit={(event) => void handleSubmit(event)} noValidate className="space-y-5">
        {showExpiredNotice && !formError ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-gold bg-background-secondary px-4 py-3 font-body text-body-md text-primary"
          >
            <span
              className="material-symbols-outlined mt-0.5 text-lg text-accent-label"
              aria-hidden="true"
            >
              schedule
            </span>
            <span>{copy.sessionExpiredBanner}</span>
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
            htmlFor="admin-email"
            className="mb-1.5 block font-label text-label-lg text-primary"
          >
            {copy.emailLabel}
          </label>
          <Input
            id="admin-email"
            type="email"
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            value={email}
            maxLength={AUTH_FIELD_LIMITS.email}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'admin-email-error' : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`bg-background-secondary ${errors.email ? 'border-form-error focus:border-form-error' : ''}`}
            required
          />
          {errors.email ? (
            <p
              id="admin-email-error"
              role="alert"
              className="mt-1.5 font-body text-body-md text-form-error"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <PasswordField
          id="admin-password"
          label={copy.passwordLabel}
          placeholder={copy.passwordPlaceholder}
          autoComplete="current-password"
          value={password}
          maxLength={AUTH_FIELD_LIMITS.passwordMax}
          onChange={(event) => {
            setPassword(event.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
          }}
          error={errors.password}
          required
        />

        <div className="flex justify-end">
          <Link
            to={ROUTES.ADMIN_FORGOT_PASSWORD}
            className="font-label text-label-md text-accent-label underline underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copy.forgotPasswordLink}
          </Link>
        </div>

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

        {registerAllowed === true ? (
          <div className="text-center font-body text-body-sm text-secondary">
            <Link
              to={ROUTES.ADMIN_REGISTER}
              className="font-label text-label-md text-accent-label underline underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {copy.registerLink}
            </Link>
            <p className="mt-1">{copy.registerLinkHint}</p>
          </div>
        ) : null}
      </form>
    </AuthCardLayout>
  );
}
