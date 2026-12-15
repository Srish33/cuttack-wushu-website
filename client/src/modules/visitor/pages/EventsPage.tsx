import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { EventsCalendar } from '../components/EventsCalendar';
import { useAsyncData } from '../hooks/useAsyncData';
import { listEvents } from '../services/eventsService';
import { getEventsContent } from '../services/siteContentService';

export default function EventsPage() {
  const state = useAsyncData(listEvents);
  const contentState = useAsyncData(getEventsContent);
  const [selectedDate, setSelectedDate] = useState(() => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  });
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [directoryCategory, setDirectoryCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'upcoming' | 'ongoing' | 'past'>('upcoming');
  const categories = useMemo(
    () => (state.data ? [...new Set(state.data.map((item) => item.category))] : []),
    [state.data],
  );
  if (!contentState.data)
    return (
      <main>
        <VisitorContentState state={contentState}>{() => null}</VisitorContentState>
      </main>
    );
  const content = contentState.data;
  return (
    <main>
      <SectionNav
        sections={
          [
            { id: 'event-calendar', label: 'Calendar' },
            { id: 'event-directory', label: 'Directory' },
          ] as SectionNavItem[]
        }
      />
      <PageHero {...content.hero} />
      <section
        id="event-calendar"
        className="mx-auto grid max-w-7xl scroll-mt-24 gap-8 px-4 sm:px-6 lg:px-8 py-section-y lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <EventsCalendar events={state.data ?? []} onSelect={setSelectedDate} />
        </div>
        <div>
          <VisitorContentState state={state}>
            {(events) => {
              const selected = events.filter((event) => event.date === selectedDate);
              return selected.length ? (
                <ul className="space-y-4">
                  {selected.map((event) => (
                    <li key={event.slug} className="rounded border border-default bg-surface p-5">
                      <p className="font-label text-label-sm uppercase text-accent-label">
                        {event.category} · {event.date}
                      </p>
                      <Link
                        to={`/events/${event.slug}`}
                        className="mt-2 block font-title text-title-lg underline"
                      >
                        {event.title}
                      </Link>
                      <p className="mt-2 text-body-md text-secondary">{event.description}</p>
                      {event.venue && (
                        <p className="mt-2 text-body-md text-secondary">{event.venue}</p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title={content.emptyDateTitle}
                  message={content.emptyDateMessage.replace('{date}', selectedDate)}
                />
              );
            }}
          </VisitorContentState>
        </div>
      </section>
      <section id="event-directory" className="scroll-mt-24 border-t border-default">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-section-y">
          <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {content.directoryHeading}
          </h2>
          <div className="mt-6 grid items-end gap-4 rounded border border-default bg-surface p-5 sm:grid-cols-[1fr_16rem]">
            <label className="block font-semibold font-label text-label-md">
              Search events
              <input
                aria-label="Search events"
                value={directoryQuery}
                onChange={(event) => setDirectoryQuery(event.target.value)}
                className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Search by title or description"
              />
            </label>
            <label className="block font-semibold font-label text-label-md">
              Category
              <select
                aria-label="Filter directory by category"
                value={directoryCategory}
                onChange={(event) => setDirectoryCategory(event.target.value)}
                className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <div
            role="group"
            aria-label="Filter events by status"
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            {(
              [
                { value: 'upcoming', label: content.statusTabs[0] },
                { value: 'ongoing', label: content.statusTabs[1] },
                { value: 'past', label: content.statusTabs[2] },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                aria-pressed={statusFilter === tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`inline-flex h-11 items-center rounded-md border px-4 font-label text-label-md font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  statusFilter === tab.value
                    ? 'border-navy-button bg-navy-button text-white hover:bg-navy-button-hover'
                    : 'border-navy-button bg-filter-surface text-navy-button hover:bg-navy-button/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <VisitorContentState state={state}>
            {(events) => {
              const query = directoryQuery.trim().toLocaleLowerCase();
              const today = new Date().toISOString().slice(0, 10);
              const listed = events
                .filter((event) => {
                  const matchesText =
                    !query ||
                    `${event.title} ${event.description} ${event.category}`
                      .toLocaleLowerCase()
                      .includes(query);
                  const matchesCategory =
                    directoryCategory === 'all' || event.category === directoryCategory;
                  const matchesStatus =
                    statusFilter === 'ongoing'
                      ? event.date === today
                      : statusFilter === 'upcoming'
                        ? event.date > today
                        : event.date < today;
                  return matchesText && matchesCategory && matchesStatus;
                })
                .sort((a, b) => a.date.localeCompare(b.date));
              return listed.length ? (
                <ul className="mt-6 space-y-4">
                  {listed.map((event) => (
                    <li
                      key={event.slug}
                      className="flex flex-col gap-4 rounded border border-default bg-surface p-5 sm:flex-row sm:items-center"
                    >
                      <img
                        src={event.image}
                        width={event.imageWidth}
                        height={event.imageHeight}
                        alt=""
                        loading="lazy"
                        className="h-28 w-full shrink-0 rounded object-cover sm:w-44"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap gap-2">
                          <span className="rounded-full border border-gold px-2 py-0.5 font-label text-label-sm uppercase text-accent-label">
                            {event.date}
                          </span>
                          <span className="rounded-full border border-default px-2 py-0.5 font-label text-label-sm uppercase text-accent-label">
                            {event.category}
                          </span>
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{event.title}</h3>
                        <p className="mt-1 text-body-md text-secondary">{event.description}</p>
                        {event.venue && (
                          <p className="mt-1 text-body-md text-secondary">{event.venue}</p>
                        )}
                      </div>
                      <Link
                        to={`/events/${event.slug}`}
                        className="w-fit shrink-0 rounded bg-button-primary px-4 py-2 font-label text-label-lg text-white transition-colors hover:bg-button-hover"
                      >
                        {content.viewDetailsLabel} →
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6">
                  <EmptyState
                    title={content.directoryEmptyTitle}
                    message={content.directoryEmptyMessage}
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
