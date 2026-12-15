import { Link } from 'react-router-dom';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listEvents } from '../../services/eventsService';
import type { HomeHighlightsContent } from '../../types/content';
import { isUpcomingEvent } from '../../utils/eventDates';

type UpcomingContent = HomeHighlightsContent['upcomingEvents'];

interface EventCardData {
  title: string;
  dateLabel: string;
  venueLabel: string;
  description: string;
  category: string;
  href: string;
}

export function UpcomingEventsSection({ content }: { content: UpcomingContent }) {
  const state = useAsyncData(listEvents);
  return (
    <section
      id="upcoming-events"
      className="scroll-mt-24 bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to px-6 py-section-y text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {content.heading}
          </h2>
          <Link to={content.linkHref} className="font-label text-label-md text-amber underline">
            {content.linkLabel}
          </Link>
        </div>
        <VisitorContentState state={state}>
          {(events) => {
            const realItems: EventCardData[] = events
              .filter((event) => !event.placeholder && isUpcomingEvent(event.date))
              .slice(0, 3)
              .map((event) => ({
                title: event.title,
                dateLabel: event.date,
                venueLabel: event.venue ?? content.venuePendingLabel,
                description: event.description,
                category: event.category,
                href: `/events/${event.slug}`,
              }));
            const showingDemo = realItems.length === 0;
            const items: EventCardData[] = showingDemo
              ? content.demoItems.map((item) => ({ ...item, href: content.linkHref }))
              : realItems;
            return (
              <>
                {showingDemo && (
                  <p className="mt-4 max-w-3xl text-body-md text-amber">{content.demoNote}</p>
                )}
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  {items.map((item) => (
                    <article
                      key={item.title}
                      className="flex flex-col rounded border border-darkline bg-medal-surface p-5"
                    >
                      <span className="w-fit rounded-full border border-gold px-2 py-0.5 font-label text-label-sm uppercase text-gold">
                        {item.category}
                      </span>
                      <h3 className="mt-3 font-headline text-headline-md uppercase">
                        {item.title}
                      </h3>
                      <p className="mt-3 flex items-center gap-2 text-body-md text-amber">
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">
                          calendar_month
                        </span>
                        {item.dateLabel}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-body-md text-pale">
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">
                          location_on
                        </span>
                        {item.venueLabel}
                      </p>
                      <p className="mt-3 text-body-md text-pale">{item.description}</p>
                      <Link
                        to={item.href}
                        className="mt-5 inline-block w-fit rounded bg-gold px-4 py-2 font-label text-label-lg text-navy transition-colors hover:bg-amber"
                      >
                        {content.viewDetailsLabel} →
                      </Link>
                    </article>
                  ))}
                </div>
              </>
            );
          }}
        </VisitorContentState>
      </div>
    </section>
  );
}
