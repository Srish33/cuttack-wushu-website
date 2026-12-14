import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from '../../themes';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from './ThemeContext';

function ThemeLabel() {
  const { theme } = useTheme();
  return <span>{theme}</span>;
}

describe('ThemeProvider initial theme', () => {
  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    document.documentElement.classList.remove('dark');
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('uses the system preference when there is no saved theme', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    render(
      <ThemeProvider>
        <ThemeLabel />
      </ThemeProvider>,
    );

    expect(screen.getByText('dark')).toBeInTheDocument();
    expect(document.documentElement).toHaveClass('dark');
  });

  it('uses the saved theme instead of the system preference', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    render(
      <ThemeProvider>
        <ThemeLabel />
      </ThemeProvider>,
    );

    expect(screen.getByText('light')).toBeInTheDocument();
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
