import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PublicNavbar } from '../../shared/components/PublicNavbar';
import { PublicFooter } from '../../shared/components/PublicFooter';
import { BackToTop } from '../../shared/components/BackToTop';

export function PublicLayout() {
  const { pathname, hash } = useLocation();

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
    <div className="min-h-screen bg-page text-primary transition-colors duration-state-change">
      <PublicNavbar />
      <Outlet />
      <PublicFooter />
      <BackToTop />
    </div>
  );
}
