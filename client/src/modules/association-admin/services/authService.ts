import { AUTH_CONTENT } from '../data/authContent';
import type {
  AuthMeResponse,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
  MessageResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
} from '../types/auth';

const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

const API_BASE_URL = (
  rawBase
    ? rawBase.replace(/\/$/, '').endsWith('/api')
      ? `${rawBase.replace(/\/$/, '')}/v1`
      : rawBase.replace(/\/$/, '')
    : '/api/v1'
) as string;

interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, string>;
  };
}

export class AuthApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    code = 'AUTH_ERROR',
    details?: Record<string, string>,
  ) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function getAuthContent() {
  return AUTH_CONTENT;
}

async function requestAuth<T>(
  path: string,
  options: RequestInit,
  fallbackMessage: string,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/auth${path}`, {
      credentials: 'include',
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new AuthApiError(fallbackMessage, 0, 'NETWORK_ERROR');
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const errorPayload = (body as ApiErrorBody | null)?.error;
    throw new AuthApiError(
      errorPayload?.message ?? fallbackMessage,
      response.status,
      errorPayload?.code ?? 'AUTH_ERROR',
      errorPayload?.details,
    );
  }

  return body as T;
}

export function fetchCurrentSession(): Promise<AuthMeResponse> {
  return requestAuth<AuthMeResponse>('/me', { method: 'GET' }, 'Unable to verify session.');
}

export function loginWithPassword(payload: LoginPayload): Promise<AuthMeResponse> {
  return requestAuth<AuthMeResponse>(
    '/login',
    { method: 'POST', body: JSON.stringify(payload) },
    AUTH_CONTENT.login.genericError,
  );
}

export function registerWithPassword(payload: RegisterPayload): Promise<RegisterResponse> {
  return requestAuth<RegisterResponse>(
    '/register',
    { method: 'POST', body: JSON.stringify(payload) },
    AUTH_CONTENT.register.genericError,
  );
}

export function logoutSession(): Promise<MessageResponse> {
  return requestAuth<MessageResponse>(
    '/logout',
    { method: 'POST' },
    'Unable to sign out right now.',
  );
}

export function requestPasswordResetEmail(
  payload: ForgotPasswordPayload,
): Promise<MessageResponse> {
  return requestAuth<MessageResponse>(
    '/forgot-password',
    { method: 'POST', body: JSON.stringify(payload) },
    AUTH_CONTENT.forgotPassword.genericError,
  );
}

export function verifyResetToken(token: string): Promise<{ valid: boolean }> {
  return requestAuth<{ valid: boolean }>(
    `/reset-password/validate?token=${encodeURIComponent(token)}`,
    { method: 'GET' },
    AUTH_CONTENT.resetPassword.invalidMessage,
  );
}

export function submitResetPassword(payload: ResetPasswordPayload): Promise<MessageResponse> {
  return requestAuth<MessageResponse>(
    '/reset-password',
    { method: 'POST', body: JSON.stringify(payload) },
    AUTH_CONTENT.resetPassword.genericError,
  );
}

export function submitChangePassword(payload: ChangePasswordPayload): Promise<MessageResponse> {
  return requestAuth<MessageResponse>(
    '/change-password',
    { method: 'POST', body: JSON.stringify(payload) },
    AUTH_CONTENT.authenticated.changePasswordError,
  );
}
