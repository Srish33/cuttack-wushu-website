import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { EventsCalendar } from '../components/EventsCalendar';
import { useAsyncData } from '../hooks/useAsyncData';
import { listEvents } from '../services/eventsService';

export default function EventsPage() {
  const state = useAsyncData(listEvents);
  const [selectedDate, setSelectedDate] = useState(() => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  });
  const [timeFilter, setTimeFilter] = useState('all');
  const [category, setCategory] = useState('all');
  return (
    <main>
      <PageIntro
        eyebrow="What’s on"
        title="Events & calendar"
        description="Browse confirmed association events. Calendar entries are derived from published event dates."
        dark
      />
      <div className="relative h-48 overflow-hidden bg-navy">
        <img
          src="/assets/images/wushu/taolu-aerial-flying-kick.webp"
          width={1200}
          height={656}
          alt=""
          className="h-full w-full object-cover opacity-50"
        />
        <p className="absolute bottom-4 right-6 max-w-sm text-right text-label-sm text-white">
          Illustrative Stitch design artwork — not a historical event photograph.
        </p>
      </div>
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-section-y lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <EventsCalendar events={state.data ?? []} onSelect={setSelectedDate} />
        </div>
        <div>
          <div className="mb-4 flex flex-wrap gap-3">
            <label className="font-label text-label-md">
              Show
              <select
                aria-label="Filter events by time"
                value={timeFilter}
                onChange={(event) => setTimeFilter(event.target.value)}
                className="ml-2 rounded border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
              >
                <option value="all">All</option>
                <option value="upcoming">Upcoming</option>
                <option value="past">Past</option>
              </select>
            </label>
            <label className="font-label text-label-md">
              Category
              <select
                aria-label="Filter events by category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="ml-2 rounded border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
              >
                <option value="all">All</option>
                <option value="Championship">Championship</option>
                <option value="Seminar">Seminar</option>
              </select>
            </label>
          </div>
          <VisitorContentState state={state}>
            {(events) => {
              const today = new Date().toISOString().slice(0, 10);
              const selected = events.filter((event) => {
                const matchesTime =
                  timeFilter === 'all' ||
                  (timeFilter === 'upcoming' && event.date >= today) ||
                  (timeFilter === 'past' && event.date < today);
                return (
                  event.date === selectedDate &&
                  (category === 'all' || event.category === category) &&
                  matchesTime
                );
              });
              return selected.length ? (
                <ul className="space-y-4">
                  {selected.map((event) => (
                    <li
                      key={event.slug}
                      className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
                    >
                      <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                        {event.category} · {event.date}
                      </p>
                      <Link
                        to={`/events/${event.slug}`}
                        className="mt-2 block font-title text-title-lg underline"
                      >
                        {event.title}
                      </Link>
                      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {event.description}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title="No events on this date"
                  message={`No verified events are published for ${selectedDate}.`}
                />
              );
            }}
          </VisitorContentState>
        </div>
      </section>
      <section className="border-t border-light-border-default dark:border-dark-border-default">
        <div className="mx-auto max-w-6xl px-6 py-section-y">
          <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
            Event directory
          </p>
          <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
            All published events
          </h2>
          <VisitorContentState state={state}>
            {(events) => {
              const today = new Date().toISOString().slice(0, 10);
              const listed = events
                .filter((event) => {
                  const matchesTime =
                    timeFilter === 'all' ||
                    (timeFilter === 'upcoming' && event.date >= today) ||
                    (timeFilter === 'past' && event.date < today);
                  return (category === 'all' || event.category === category) && matchesTime;
                })
                .sort((a, b) => a.date.localeCompare(b.date));
              return listed.length ? (
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {listed.map((event) => (
                    <li
                      key={event.slug}
                      className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
                    >
                      <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                        {event.category} · {event.date}
                      </p>
                      <Link
                        to={`/events/${event.slug}`}
                        className="mt-2 block font-title text-title-lg underline"
                      >
                        {event.title}
                      </Link>
                      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {event.description}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6">
                  <EmptyState
                    title="No events published yet"
                    message="Verified event dates will appear here."
                  />
                </div>
              );
            }}
          </VisitorContentState>
        </div>
      </section>
    </main>
  );
}
