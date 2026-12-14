import { useState } from 'react';
import type { VisitorContent } from '../types/content';

type TestimonialsContent = VisitorContent['home']['highlights']['testimonials'];

export function TestimonialsCarousel({ content }: { content: TestimonialsContent }) {
  const [active, setActive] = useState(0);
  const move = (offset: number) => {
    setActive((current) => (current + offset + content.quotes.length) % content.quotes.length);
  };
  return (
    <section className="mx-auto max-w-6xl px-6 py-section-y">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
            {content.eyebrow}
          </p>
          <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {content.heading}
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => move(-1)}
            className="rounded border border-light-border-default bg-light-surface px-3 py-2 dark:border-dark-border-default dark:bg-dark-surface"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => move(1)}
            className="rounded border border-light-border-default bg-light-surface px-3 py-2 dark:border-dark-border-default dark:bg-dark-surface"
          >
            →
          </button>
        </div>
      </div>
      <blockquote
        aria-live="polite"
        className="mt-6 min-h-28 rounded border border-dashed border-light-border-default bg-light-surface p-6 text-body-lg italic text-light-text-secondary dark:border-dark-border-default dark:bg-dark-surface dark:text-dark-text-secondary"
      >
        {content.quotes[active]}
      </blockquote>
      <p className="mt-3 text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
        {content.pendingLabel}
      </p>
    </section>
  );
}
