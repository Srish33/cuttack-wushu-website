import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getEventSubEvent } from '../services/eventsService';

export default function SubEventDetailsPage() {
  const { slug = '', subSlug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getEventSubEvent(slug, subSlug), [slug, subSlug]));
  return (
    <main>
      <PageIntro
        eyebrow="Event session"
        title="Sub-event details"
        description="Competition divisions and session information appear when confirmed."
        dark
      />
      <section className="mx-auto max-w-5xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(result) => {
            const event = result?.event;
            const subEvent = result?.subEvent;
            if (!event || !subEvent)
              return (
                <EmptyState
                  title="Sub-event not found"
                  message="This event session is unavailable or has not been verified."
                />
              );
            return (
              <article className="rounded border border-light-border-default bg-light-surface p-6 dark:border-dark-border-default dark:bg-dark-surface">
                <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                  {event.title}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{subEvent.title}</h2>
                <p className="mt-4 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                  {subEvent.description}
                </p>
                <p className="mt-4 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  Session schedule and divisions are pending verified publication.
                </p>
                <Link
                  to={`/events/${event.slug}`}
                  className="mt-6 inline-block font-label text-label-md underline"
                >
                  ← Event details
                </Link>
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
