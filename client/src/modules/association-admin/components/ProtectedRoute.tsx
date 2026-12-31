import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoadingState } from '../../../shared/components/LoadingState';
import { ROUTES } from '../../../shared/constants/routes';
import { useAuth } from '../hooks/useAuth';

export function ProtectedRoute() {
  const { status, sessionExpired } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-page text-primary">
        <LoadingState label="Verifying administrator session" />
      </div>
    );
  }

  if (status !== 'authenticated') {
    return (
      <Navigate
        to={ROUTES.ADMIN_LOGIN}
        replace
        state={{ from: location.pathname + location.search, expired: sessionExpired }}
      />
    );
  }

  return <Outlet />;
}
