import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getEventSubEvent } from '../services/eventsService';
import { getDetailIntros } from '../services/siteContentService';

export default function SubEventDetailsPage() {
  const { slug = '', subSlug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getEventSubEvent(slug, subSlug), [slug, subSlug]));
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.subEvent;
  return (
    <main>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to={`/events/${slug}`} label="Event details" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-section-y">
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
              <article className="rounded border border-default bg-surface p-6 ">
                <p className="font-label text-label-sm uppercase text-accent-label ">
                  {event.title}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{subEvent.title}</h2>
                <p className="mt-4 text-body-lg text-secondary ">{subEvent.description}</p>
                <p className="mt-4 text-body-md text-secondary ">
                  Session schedule and divisions are pending verified publication.
                </p>
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
