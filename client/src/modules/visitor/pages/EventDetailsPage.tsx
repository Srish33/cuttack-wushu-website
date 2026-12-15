import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getEventBySlug } from '../services/eventsService';
import { getDetailIntros } from '../services/siteContentService';

export default function EventDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getEventBySlug(slug), [slug]));
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.event;
  return (
    <main>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to="/events" label="Back to events" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-section-y">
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
                <p className="mt-6 font-label text-label-sm uppercase text-accent-label ">
                  {event.category} · {event.date}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{event.title}</h2>
                <p className="mt-4 text-body-lg text-secondary ">{event.description}</p>
                <dl className="mt-6 grid gap-4 rounded border border-default bg-surface p-5 sm:grid-cols-2">
                  <div>
                    <dt className="font-label text-label-md">Date</dt>
                    <dd className="mt-1 text-body-md text-secondary ">{event.date}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-md">Venue</dt>
                    <dd className="mt-1 text-body-md text-secondary ">
                      {event.venue ?? 'Venue to be confirmed'}
                    </dd>
                  </div>
                  {event.durationLabel && (
                    <div>
                      <dt className="font-label text-label-md">Duration</dt>
                      <dd className="mt-1 text-body-md text-secondary ">{event.durationLabel}</dd>
                    </div>
                  )}
                </dl>
                {event.placeholder && (
                  <p className="mt-4 text-body-md text-secondary ">
                    Illustrative sample event — confirmed details will replace these placeholders.
                  </p>
                )}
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
