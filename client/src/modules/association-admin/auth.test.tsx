import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../../app/providers/ThemeProvider';
import { PublicNavbar } from '../../shared/components/PublicNavbar';
import { ROUTES } from '../../shared/constants/routes';
import { ProtectedRoute } from './components/ProtectedRoute';
import AdminAuthenticatedPage from './pages/AdminAuthenticatedPage';
import AdminLoginPage from './pages/AdminLoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import { AuthProvider } from './providers/AuthProvider';

const mockUser = {
  id: 'admin-1',
  fullName: 'Test Admin',
  email: 'admin@cdwa-test.org',
  role: 'association_admin' as const,
  permissions: ['news_articles.view'],
  lastLoginAt: null,
};

const mockSession = {
  inactiveExpiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  absoluteExpiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
  inactivityTimeoutMinutes: 30,
};

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
}

function renderAuthRoutes(initialEntry: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AuthProvider>
          <Routes>
            <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />
            <Route path={ROUTES.ADMIN_FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.ADMIN_RESET_PASSWORD} element={<ResetPasswordPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.ADMIN_HOME} element={<AdminAuthenticatedPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('Admin registration UI', () => {
  function renderRegisterPage() {
    return render(
      <ThemeProvider>
        <MemoryRouter initialEntries={[ROUTES.ADMIN_REGISTER]}>
          <AuthProvider>
            <Routes>
              <Route path={ROUTES.ADMIN_REGISTER} element={<RegisterPage />} />
              <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      </ThemeProvider>,
    );
  }

  it('requires matching passwords before submitting', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/settings/registration')) return jsonResponse({ allowed: true }, 200);
      if (url.endsWith('/auth/register')) return jsonResponse({}, 201);
      return jsonResponse({}, 401);
    });

    renderRegisterPage();
    await screen.findByRole('heading', { name: 'Register' });

    await user.type(screen.getByLabelText('Full name'), 'New Admin');
    await user.type(screen.getByLabelText('Email address'), 'new@cdwa-test.org');
    await user.type(screen.getByLabelText('Create password'), 'StrongPassword!2027');
    await user.type(screen.getByLabelText('Confirm password'), 'DifferentPassword!2027');
    await user.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalledWith(
      expect.stringContaining('/auth/register'),
      expect.anything(),
    );
  });

  it('surfaces the server error message when registration fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/settings/registration')) return jsonResponse({ allowed: true }, 200);
      if (url.endsWith('/auth/register')) {
        return jsonResponse(
          { error: { code: 'EMAIL_TAKEN', message: 'An account with this email already exists.' } },
          409,
        );
      }
      return jsonResponse({}, 401);
    });

    renderRegisterPage();
    await screen.findByRole('heading', { name: 'Register' });

    await user.type(screen.getByLabelText('Full name'), 'New Admin');
    await user.type(screen.getByLabelText('Email address'), 'taken@cdwa-test.org');
    await user.type(screen.getByLabelText('Create password'), 'StrongPassword!2027');
    await user.type(screen.getByLabelText('Confirm password'), 'StrongPassword!2027');
    await user.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(
      await screen.findByText('An account with this email already exists.'),
    ).toBeInTheDocument();
  });

  it('shows the success state after a successful registration', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/settings/registration')) return jsonResponse({ allowed: true }, 200);
      if (url.endsWith('/auth/register')) {
        return jsonResponse({ admin: { id: 'new-1', email: 'new@cdwa-test.org' } }, 201);
      }
      return jsonResponse({}, 401);
    });

    renderRegisterPage();
    await screen.findByRole('heading', { name: 'Register' });

    await user.type(screen.getByLabelText('Full name'), 'New Admin');
    await user.type(screen.getByLabelText('Email address'), 'new@cdwa-test.org');
    await user.type(screen.getByLabelText('Create password'), 'StrongPassword!2027');
    await user.type(screen.getByLabelText('Confirm password'), 'StrongPassword!2027');
    await user.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(await screen.findByRole('heading', { name: 'Account Created' })).toBeInTheDocument();
  });
});

describe('Admin authentication UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders an Admin Login link in PublicNavbar', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <PublicNavbar />
        </MemoryRouter>
      </ThemeProvider>,
    );
    const adminLinks = screen.getAllByRole('link', { name: 'Admin Login' });
    expect(adminLinks.length).toBeGreaterThanOrEqual(1);
    expect(adminLinks[0]).toHaveAttribute('href', ROUTES.ADMIN_LOGIN);
  });

  it('shows a registration link when registration is enabled', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/settings/registration')) return jsonResponse({ allowed: true }, 200);
      if (url.endsWith('/auth/me')) return jsonResponse({}, 401);
      return jsonResponse({}, 404);
    });

    renderAuthRoutes(ROUTES.ADMIN_LOGIN);
    await screen.findByRole('heading', { name: 'Admin Sign In' });
    expect(
      await screen.findByRole('link', { name: 'Create a platform administrator account' }),
    ).toHaveAttribute('href', ROUTES.ADMIN_REGISTER);
  });

  it('redirects unauthenticated users from /admin to /admin/login', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      jsonResponse({ error: { code: 'UNAUTHORIZED', message: 'Authentication required.' } }, 401),
    );

    renderAuthRoutes(ROUTES.ADMIN_HOME);
    expect(await screen.findByRole('heading', { name: 'Admin Sign In' })).toBeInTheDocument();
  });

  it('validates login inputs, toggles password visibility, and signs in', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/auth/me')) {
        return jsonResponse({ error: { code: 'UNAUTHORIZED', message: 'Not signed in' } }, 401);
      }
      if (url.endsWith('/auth/login')) {
        return jsonResponse({ user: mockUser, session: mockSession }, 200);
      }
      return jsonResponse({}, 404);
    });

    renderAuthRoutes(ROUTES.ADMIN_LOGIN);
    await screen.findByRole('heading', { name: 'Admin Sign In' });

    const passwordInput = screen.getByLabelText('Password') as HTMLInputElement;
    expect(passwordInput.type).toBe('password');

    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passwordInput.type).toBe('text');
    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(passwordInput.type).toBe('password');

    await user.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Enter your password.')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Email address'), 'bad-email');
    await user.type(passwordInput, 'StrongTestPassword!2026');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();

    await user.clear(screen.getByLabelText('Email address'));
    await user.type(screen.getByLabelText('Email address'), mockUser.email);
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByText('Signed-in Administrator')).toBeInTheDocument();
    expect(screen.getByText(mockUser.email)).toBeInTheDocument();
  });

  it('shows server error on invalid credentials', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/auth/me')) return jsonResponse({}, 401);
      return jsonResponse(
        { error: { code: 'UNAUTHORIZED', message: 'Invalid email or password.' } },
        401,
      );
    });

    renderAuthRoutes(ROUTES.ADMIN_LOGIN);
    await screen.findByRole('heading', { name: 'Admin Sign In' });
    await user.type(screen.getByLabelText('Email address'), 'admin@cdwa-test.org');
    await user.type(screen.getByLabelText('Password'), 'WrongPassword123!');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument();
  });

  it('handles forgot-password success and unconfigured email error states', async () => {
    const user = userEvent.setup();
    let callCount = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/auth/me')) return jsonResponse({}, 401);
      callCount += 1;
      if (callCount === 1) {
        return jsonResponse(
          {
            error: {
              code: 'EMAIL_SERVICE_UNAVAILABLE',
              message: 'Password reset email delivery is not configured yet.',
            },
          },
          503,
        );
      }
      return jsonResponse(
        {
          message: 'If an active administrator account matches that email, a reset link was sent.',
        },
        200,
      );
    });

    renderAuthRoutes(ROUTES.ADMIN_FORGOT_PASSWORD);
    await screen.findByRole('heading', { name: 'Forgot Password' });

    await user.type(screen.getByLabelText('Email address'), mockUser.email);
    await user.click(screen.getByRole('button', { name: 'Send Reset Link' }));
    expect(
      await screen.findByText('Password reset email delivery is not configured yet.'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Send Reset Link' }));
    expect(
      await screen.findByText(
        'If an active administrator account matches that email, a reset link was sent.',
      ),
    ).toBeInTheDocument();
  });

  it('shows invalid-link state without token and resets password with valid token', async () => {
    const user = userEvent.setup();
    const token = 'a'.repeat(64);
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.endsWith('/auth/me')) return jsonResponse({}, 401);
      if (url.includes('/reset-password/validate')) return jsonResponse({ valid: true }, 200);
      if (url.endsWith('/auth/reset-password')) {
        return jsonResponse({ message: 'Your password has been reset successfully.' }, 200);
      }
      return jsonResponse({}, 404);
    });

    const invalidView = renderAuthRoutes(ROUTES.ADMIN_RESET_PASSWORD);
    expect(
      await screen.findByRole('heading', { name: 'Invalid or Expired Link' }),
    ).toBeInTheDocument();
    invalidView.unmount();

    renderAuthRoutes(`${ROUTES.ADMIN_RESET_PASSWORD}?token=${token}`);
    expect(await screen.findByRole('heading', { name: 'Reset Password' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('New password'), 'NewStrongPassword!2027');
    await user.type(screen.getByLabelText('Confirm new password'), 'MismatchPassword!2027');
    await user.click(screen.getByRole('button', { name: 'Reset Password' }));
    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument();

    await user.clear(screen.getByLabelText('Confirm new password'));
    await user.type(screen.getByLabelText('Confirm new password'), 'NewStrongPassword!2027');
    await user.click(screen.getByRole('button', { name: 'Reset Password' }));

    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Password Updated' })).toBeInTheDocument(),
    );
  });
});
