import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../app/providers/ThemeContext';
import { getSiteIdentityContent } from '../../modules/visitor/services/siteContentService';
import type { SiteIdentityContent } from '../../modules/visitor/types/siteIdentity';
import { ShareModal } from './ShareModal';
import { ADMIN_NAV_LABEL, ROUTES } from '../constants/routes';
import { sharePageNative } from '../utils/sharePage';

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
  const [identity, setIdentity] = useState<SiteIdentityContent | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Hide while scrolling down and reveal again when scrolling up; the
  // sticky header keeps its layout space, so page content never jumps.
  // The anchor only moves once the threshold is crossed, so slow
  // trackpad scrolling still accumulates enough travel to toggle.
  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
      } else if (currentScrollY > lastScrollY.current + 4) {
        setIsVisible(false);
        lastScrollY.current = currentScrollY;
      } else if (currentScrollY < lastScrollY.current - 4) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let active = true;
    getSiteIdentityContent()
      .then((siteIdentity) => {
        if (active) setIdentity(siteIdentity);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  async function handleShare() {
    const outcome = await sharePageNative();
    if (outcome === 'unavailable') {
      setMenuOpen(false);
      setShareOpen(true);
    }
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap font-label text-label-lg transition-colors ${isActive ? 'border-b-2 border-amber pb-1 text-amber' : 'text-pale hover:text-white'}`;

  const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
    `relative block whitespace-nowrap pb-1 text-center font-label text-label-lg transition-colors ${isActive ? "text-amber after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-8 after:-translate-x-1/2 after:bg-amber after:content-['']" : 'text-pale hover:text-white'}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-raised bg-gradient-to-r from-header-gradient-from via-header-gradient-via to-header-gradient-to text-white shadow-sm transition-transform duration-300 motion-reduce:transition-none ${isVisible || menuOpen || shareOpen ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label={identity ? `${identity.associationName} home` : undefined}
            className="flex shrink-0 items-center gap-3"
          >
            {identity && (
              <img
                src={identity.logo.src}
                width={identity.logo.width}
                height={identity.logo.height}
                alt={identity.logo.alt}
                className="h-12 w-12 rounded-full bg-white object-cover"
              />
            )}
            {identity && (
              <span className="hidden font-bold font-label text-label-lg sm:inline">
                {identity.associationName}
              </span>
            )}
            {identity && (
              <span className="font-bold font-label text-label-lg sm:hidden">
                {identity.shortName}
              </span>
            )}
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
              </div>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              title="Toggle light/dark theme"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-raised bg-raised-surface text-amber transition-colors duration-state-change hover:border-amber/60 hover:bg-raised-hover"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {theme === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="hidden rounded border border-raised bg-raised-surface px-4 py-2 font-label text-label-lg text-white transition-colors duration-state-change hover:bg-raised-hover sm:block"
            >
              Share ›
            </button>
            <Link
              to={ROUTES.ADMIN_LOGIN}
              aria-label={ADMIN_NAV_LABEL}
              title={ADMIN_NAV_LABEL}
              className="hidden h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded border border-amber/50 bg-raised-surface px-3 font-label text-label-lg text-amber transition-colors duration-state-change hover:border-amber hover:bg-raised-hover hover:text-white sm:inline-flex"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                login
              </span>
              <span className="lg:hidden xl:inline">{ADMIN_NAV_LABEL}</span>
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-raised bg-raised-surface text-white hover:bg-raised-hover lg:hidden"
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
          className={`overflow-hidden border-raised bg-gradient-to-b from-nav-gradient-from to-nav-gradient-to px-4 sm:px-6 lg:px-8 transition-[max-height,opacity,padding] duration-surface-enter lg:hidden ${menuOpen ? 'max-h-96 border-t py-4 opacity-100' : 'pointer-events-none max-h-0 border-t-0 py-0 opacity-0'}`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={mobileNavClass}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => void handleShare()}
              className="whitespace-nowrap text-center font-label text-label-lg text-pale"
            >
              Share ›
            </button>
            <Link
              to={ROUTES.ADMIN_LOGIN}
              onClick={() => setMenuOpen(false)}
              className="col-span-2 mt-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-amber/50 bg-raised-surface px-4 py-2 font-label text-label-lg text-amber transition-colors duration-state-change hover:border-amber hover:bg-raised-hover hover:text-white sm:col-span-3"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                login
              </span>
              {ADMIN_NAV_LABEL}
            </Link>
          </div>
        </nav>
      </header>
      {shareOpen && <ShareModal onClose={() => setShareOpen(false)} />}
    </>
  );
}
