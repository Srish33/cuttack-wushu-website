import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export interface SectionNavItem {
  id: string;
  label: string;
}

export function SectionNav({ sections }: { sections: SectionNavItem[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // Band around the viewport centre accounts for the sticky navbar height.
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  if (sections.length === 0) return null;

  const scrollToSection = (id: string) => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  // Portal to <body> keeps the indicator viewport-fixed regardless of any
  // transformed/clipped ancestor in page layout trees.
  return createPortal(
    <nav
      aria-label="Page sections"
      className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 text-primary md:flex lg:left-5"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          type="button"
          onClick={() => scrollToSection(section.id)}
          aria-label={`Go to ${section.label}`}
          aria-current={activeId === section.id ? 'true' : undefined}
          className="group relative flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span
            aria-hidden="true"
            className={`block w-1.5 rounded-full transition-all duration-surface-enter ${
              activeId === section.id
                ? 'h-6 bg-gold lg:h-8'
                : 'h-4 bg-current opacity-40 group-hover:opacity-80'
            }`}
          />
          <span className="pointer-events-none absolute left-4 whitespace-nowrap rounded border border-default bg-surface px-2 py-1 font-label text-label-sm text-primary opacity-0 shadow-sm transition-opacity duration-surface-enter group-hover:opacity-100 group-focus-within:opacity-100">
            {section.label}
          </span>
        </button>
      ))}
    </nav>,
    document.body,
  );
}
