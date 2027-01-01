import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  hasPermission as checkPermission,
  type PermissionIdentifier,
} from '../../../shared/permissions/permissions';
import { AuthContext } from '../context/AuthContext';
import {
  AuthApiError,
  fetchCurrentSession,
  loginWithPassword,
  logoutSession,
} from '../services/authService';
import type { AdminUser, AuthSession, AuthStatus, LoginPayload } from '../types/auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [sessionExpired, setSessionExpired] = useState(false);
  const expiryTimerRef = useRef<number | null>(null);

  const clearExpiryTimer = useCallback(() => {
    if (expiryTimerRef.current !== null) {
      window.clearTimeout(expiryTimerRef.current);
      expiryTimerRef.current = null;
    }
  }, []);

  const clearAuthState = useCallback(
    (expired = false) => {
      clearExpiryTimer();
      setUser(null);
      setSession(null);
      setStatus('unauthenticated');
      if (expired) setSessionExpired(true);
    },
    [clearExpiryTimer],
  );

  const scheduleExpiryTimer = useCallback(
    (nextSession: AuthSession) => {
      clearExpiryTimer();
      const inactiveMs = new Date(nextSession.inactiveExpiresAt).getTime() - Date.now();
      const absoluteMs = new Date(nextSession.absoluteExpiresAt).getTime() - Date.now();
      const nextTimeoutMs = Math.min(inactiveMs, absoluteMs);
      if (nextTimeoutMs <= 0) {
        clearAuthState(true);
        return;
      }
      expiryTimerRef.current = window.setTimeout(
        () => {
          clearAuthState(true);
        },
        Math.min(nextTimeoutMs, 2_147_483_647),
      );
    },
    [clearAuthState, clearExpiryTimer],
  );

  const refreshSession = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetchCurrentSession();
      setUser(response.user);
      setSession(response.session);
      setStatus('authenticated');
      setSessionExpired(false);
      scheduleExpiryTimer(response.session);
      return true;
    } catch (error) {
      const wasExpired = error instanceof AuthApiError && error.code === 'SESSION_EXPIRED';
      clearAuthState(wasExpired);
      return false;
    }
  }, [clearAuthState, scheduleExpiryTimer]);

  useEffect(() => {
    let active = true;
    fetchCurrentSession()
      .then((response) => {
        if (!active) return;
        setUser(response.user);
        setSession(response.session);
        setStatus('authenticated');
        scheduleExpiryTimer(response.session);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const wasExpired = error instanceof AuthApiError && error.code === 'SESSION_EXPIRED';
        clearAuthState(wasExpired);
      });
    return () => {
      active = false;
      clearExpiryTimer();
    };
  }, [clearAuthState, clearExpiryTimer, scheduleExpiryTimer]);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const response = await loginWithPassword(payload);
      setUser(response.user);
      setSession(response.session);
      setStatus('authenticated');
      setSessionExpired(false);
      scheduleExpiryTimer(response.session);
    },
    [scheduleExpiryTimer],
  );

  const logout = useCallback(async () => {
    try {
      await logoutSession();
    } finally {
      clearAuthState(false);
      setSessionExpired(false);
    }
  }, [clearAuthState]);

  const hasPermission = useCallback(
    (permission: PermissionIdentifier) => checkPermission(user?.permissions, permission),
    [user?.permissions],
  );

  const clearSessionExpired = useCallback(() => {
    setSessionExpired(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        status,
        sessionExpired,
        clearSessionExpired,
        login,
        logout,
        refreshSession,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
