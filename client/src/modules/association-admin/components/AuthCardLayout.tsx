import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../../app/providers/ThemeContext';
import { ROUTES } from '../../../shared/constants/routes';
import { getAuthContent } from '../services/authService';

interface AuthCardLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCardLayout({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: AuthCardLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { brand } = getAuthContent();

  return (
    <div className="flex min-h-screen flex-col bg-page text-primary transition-colors duration-state-change">
      <header className="sticky top-0 z-40 border-b border-raised bg-gradient-to-r from-header-gradient-from via-header-gradient-via to-header-gradient-to text-white shadow-sm">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.HOME}
            aria-label={brand.name}
            className="flex min-w-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
          >
            <img
              src={brand.logoSrc}
              width={96}
              height={96}
              fetchPriority="high"
              alt={brand.logoAlt}
              className="h-11 w-11 shrink-0 rounded-full bg-white object-cover"
            />
            <span className="hidden truncate font-label text-label-lg font-bold sm:inline">
              {brand.name}
            </span>
            <span className="font-label text-label-lg font-bold sm:hidden">{brand.shortName}</span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-raised bg-raised-surface px-3 py-2 font-label text-label-lg text-pale transition-colors duration-state-change hover:border-amber/60 hover:bg-raised-hover hover:text-white"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden sm:inline">{brand.backToWebsite}</span>
              <span className="sm:hidden">{brand.shortName}</span>
            </Link>
            <button
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              title={brand.themeToggleTitle}
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-raised bg-raised-surface text-amber transition-colors duration-state-change hover:border-amber/60 hover:bg-raised-hover"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {theme === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-default bg-surface shadow-xl md:flex-row">
          <div className="flex flex-col justify-center gap-3 bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to px-6 py-8 text-white md:w-[38%] md:px-8 md:py-10">
            <p className="font-label text-label-sm uppercase tracking-widest text-amber">
              {eyebrow}
            </p>
            <h1 className="font-display text-headline-lg-mobile uppercase tracking-tight text-white sm:text-headline-lg">
              {title}
            </h1>
            <p className="font-body text-body-md text-muted-on-dark">{subtitle}</p>
          </div>

          <div className="px-6 py-7 sm:px-8 md:w-[62%] md:py-10">
            {children}
            {footer ? (
              <div className="mt-6 border-t border-default pt-5 text-center">{footer}</div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
