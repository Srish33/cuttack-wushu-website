import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../app/providers/ThemeContext';
import { ShareModal } from './ShareModal';

const links: [string, string][] = [
  ['Home', '/'],
  ['About', '/about'],
  ['Dojos', '/dojos'],
  ['Achievements', '/achievements'],
  ['News', '/news'],
  ['Events', '/events'],
  ['Gallery', '/gallery'],
  ['FAQs', '/faqs'],
  ['Contact', '/contact'],
];

export function PublicNavbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap font-label text-label-lg transition-colors ${isActive ? 'border-b-2 border-amber pb-1 text-amber' : 'text-pale hover:text-white'}`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-darkline bg-gradient-to-r from-navy via-raised to-navy text-white shadow-sm dark:border-dark-navy-border dark:from-night dark:via-navy dark:to-night">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
          <Link
            to="/"
            aria-label="Cuttack Wushu Association home"
            className="flex shrink-0 items-center gap-3"
          >
            <img
              src="/assets/images/logo/cdwa-crest-logo.webp"
              width={96}
              height={96}
              alt=""
              className="h-10 w-10 rounded-full bg-white object-cover"
            />
            <span className="hidden font-label text-label-lg sm:inline">
              Cuttack Wushu Association
            </span>
            <span className="font-label text-label-lg sm:hidden">CDWA</span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex">
            {links.map(([label, to]) => (
              <div key={to} className="relative">
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={navClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
                {to === '/about' && (
                  <span className="absolute left-1/2 top-full mt-1 flex -translate-x-1/2 gap-1">
                    <Link
                      to="/about#about-association"
                      aria-label="About Association"
                      title="About Association"
                      className="h-1.5 w-1.5 rounded-full bg-pale/70 transition-colors hover:bg-amber"
                    />
                    <Link
                      to="/about#about-wushu"
                      aria-label="About Wushu"
                      title="About Wushu"
                      className="h-1.5 w-1.5 rounded-full bg-pale/70 transition-colors hover:bg-amber"
                    />
                  </span>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              title="Toggle light/dark theme"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-darkline bg-raised text-amber transition-colors duration-state-change hover:border-amber/60 hover:bg-navy dark:border-dark-navy-border dark:bg-dark-navy-raised dark:hover:bg-dark-background-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {theme === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="hidden rounded border border-darkline bg-raised px-4 py-2 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-navy dark:border-dark-navy-border dark:bg-dark-navy-raised dark:hover:bg-dark-background-primary sm:block"
            >
              Share ›
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-darkline bg-raised text-white hover:bg-navy dark:border-dark-navy-border dark:bg-dark-navy-raised dark:hover:bg-dark-background-primary lg:hidden"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {menuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`overflow-hidden border-darkline bg-gradient-to-b from-raised to-navy px-6 transition-[max-height,opacity,padding] duration-surface-enter dark:from-navy dark:to-night lg:hidden ${menuOpen ? 'max-h-96 border-t py-4 opacity-100' : 'pointer-events-none max-h-0 border-t-0 py-0 opacity-0'}`}
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={navClass}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="text-left font-label text-label-lg text-pale"
            >
              Share ›
            </button>
          </div>
        </nav>
      </header>
      {shareOpen && <ShareModal onClose={() => setShareOpen(false)} />}
    </>
  );
}
