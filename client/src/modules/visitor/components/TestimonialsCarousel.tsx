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
          <p className="font-label text-label-sm uppercase tracking-widest text-accent-label ">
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
            className="rounded border border-default bg-surface px-3 py-2 "
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => move(1)}
            className="rounded border border-default bg-surface px-3 py-2 "
          >
            →
          </button>
        </div>
      </div>
      <blockquote
        aria-live="polite"
        className="mt-6 min-h-28 rounded border border-dashed border-default bg-surface p-6 text-body-lg italic text-secondary "
      >
        {content.quotes[active]}
      </blockquote>
      <p className="mt-3 text-label-sm text-secondary ">{content.pendingLabel}</p>
    </section>
  );
}
