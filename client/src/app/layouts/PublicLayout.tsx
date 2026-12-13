import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PublicNavbar } from '../../shared/components/PublicNavbar';
import { PublicFooter } from '../../shared/components/PublicFooter';
import { BackToTop } from '../../shared/components/BackToTop';
import { Breadcrumbs } from '../../shared/components/Breadcrumbs';

const routeNames: Record<string, string> = {
  '/about': 'About',
  '/dojos': 'Dojos',
  '/achievements': 'Achievements',
  '/news': 'News',
  '/events': 'Events',
  '/gallery': 'Gallery',
  '/contact': 'Contact',
  '/faqs': 'FAQs',
};

export function PublicLayout() {
  const { pathname, hash } = useLocation();
  const baseRoute = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`;
  const pageName = routeNames[baseRoute];

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const scrollToAnchor = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return true;
    };

    if (scrollToAnchor()) return;

    const observer = new MutationObserver(() => {
      if (scrollToAnchor()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-light-background-primary text-light-text-primary transition-colors duration-state-change dark:bg-night dark:text-dark-text-primary">
      <PublicNavbar />
      {pathname !== '/' && pageName && <Breadcrumbs items={[{ label: pageName }]} />}
      <Outlet />
      <PublicFooter />
      <BackToTop />
    </div>
  );
}
