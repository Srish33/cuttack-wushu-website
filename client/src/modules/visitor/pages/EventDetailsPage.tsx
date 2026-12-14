import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getEventBySlug } from '../services/eventsService';

export default function EventDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getEventBySlug(slug), [slug]));
  return (
    <main>
      <PageIntro
        eyebrow="Event information"
        title="Event details"
        description="Dates, venue details, and sub-events are listed only after confirmation."
        dark
      />
      <section className="mx-auto max-w-5xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(event) => {
            if (!event)
              return (
                <EmptyState
                  title="Event not found"
                  message="No event details are currently published for this address."
                />
              );
            return (
              <article>
                <img
                  src={event.image}
                  width={event.imageWidth}
                  height={event.imageHeight}
                  alt=""
                  className="max-h-[480px] w-full rounded object-cover"
                />
                <p className="mt-6 font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                  {event.category} · {event.date}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{event.title}</h2>
                <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                  {event.description}
                </p>
                {event.subEvents.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {event.subEvents.map((subEvent) => (
                      <li key={subEvent.slug}>
                        <Link
                          to={`/events/${event.slug}/sub-events/${subEvent.slug}`}
                          className="font-label text-label-md underline"
                        >
                          {subEvent.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
