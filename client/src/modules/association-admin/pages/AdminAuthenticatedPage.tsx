import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { ChangePasswordPanel } from '../components/ChangePasswordPanel';
import { useAuth } from '../hooks/useAuth';
import { getAuthContent } from '../services/authService';

/**
 * Minimal protected landing screen for Milestone 3 authentication verification.
 * Intentionally contains no CMS dashboard or content management modules (M4 scope).
 */
export default function AdminAuthenticatedPage() {
  const { user, session, logout } = useAuth();
  const navigate = useNavigate();
  const { authenticated: copy, brand } = getAuthContent();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await logout();
      navigate(ROUTES.ADMIN_LOGIN, { replace: true });
    } finally {
      setSigningOut(false);
    }
  }

  const lastLoginDisplay = user?.lastLoginAt
    ? new Date(user.lastLoginAt).toLocaleString()
    : copy.firstLoginLabel;

  const sessionTimeoutCopy = copy.sessionTimeoutTemplate.replace(
    '{minutes}',
    String(session?.inactivityTimeoutMinutes ?? 30),
  );

  return (
    <AuthCardLayout
      eyebrow={copy.eyebrow}
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-accent-label underline underline-offset-4 transition-colors hover:text-primary"
        >
          <span aria-hidden="true">←</span>
          {brand.backToWebsite}
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="rounded-md border border-default bg-background-primary p-4">
          <p className="font-label text-label-sm uppercase tracking-wider text-accent-label">
            {copy.accountHeading}
          </p>
          <p className="mt-1 font-title text-title-lg text-primary">{user?.fullName}</p>
          <dl className="mt-3 space-y-2 border-t border-default pt-3 font-body text-body-md">
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-secondary">{copy.emailLabel}</dt>
              <dd className="font-medium text-primary break-all">{user?.email}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-secondary">{copy.roleLabel}</dt>
              <dd className="font-medium text-primary">{copy.roleDisplay}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-secondary">{copy.sessionExpiryLabel}</dt>
              <dd className="font-medium text-primary">{sessionTimeoutCopy}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-secondary">{copy.lastLoginLabel}</dt>
              <dd className="font-medium text-primary">{lastLoginDisplay}</dd>
            </div>
          </dl>
        </div>

        <ChangePasswordPanel />

        <button
          type="button"
          disabled={signingOut}
          onClick={() => void handleSignOut()}
          className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-md bg-button-primary px-6 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            logout
          </span>
          {signingOut ? copy.signingOutLabel : copy.signOutLabel}
        </button>
      </div>
    </AuthCardLayout>
  );
}
