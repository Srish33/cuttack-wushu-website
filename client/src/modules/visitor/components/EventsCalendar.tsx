import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CalendarEvent } from '../types/content';

function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);
}

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function EventsCalendar({
  events,
  onSelect,
}: {
  events: CalendarEvent[];
  onSelect: (date: string) => void;
}) {
  const [month, setMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(() => isoDate(new Date()));
  const days = useMemo(() => {
    const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
    const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array(firstWeekday).fill(null),
      ...Array.from({ length: dayCount }, (_, index) => index + 1),
    ];
  }, [month]);

  function moveMonth(amount: number) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  }

  function chooseDay(day: number) {
    const selected = isoDate(new Date(month.getFullYear(), month.getMonth(), day));
    setSelectedDate(selected);
    onSelect(selected);
  }

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of events) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [events]);
  const today = isoDate(new Date());
  const selectedEvents = eventsByDate.get(selectedDate) ?? [];
  const nextEvent = events
    .filter((event) => event.date > isoDate(new Date(month.getFullYear(), month.getMonth() + 1, 0)))
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  function jumpToNextEvent() {
    if (!nextEvent) return;
    const [year = 0, monthNumber = 1, day = 1] = nextEvent.date.split('-').map(Number);
    setMonth(new Date(year, monthNumber - 1, 1));
    const selected = isoDate(new Date(year, monthNumber - 1, day));
    setSelectedDate(selected);
    onSelect(selected);
  }
  return (
    <section aria-label="Event calendar" className="rounded border border-default bg-surface p-6">
      <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-4">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => moveMonth(-1)}
          className="rounded border border-default px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          ←
        </button>
        <h2
          aria-live="polite"
          className="text-center font-headline text-headline-lg uppercase text-primary"
        >
          {formatMonth(month)}
        </h2>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => moveMonth(1)}
          className="rounded border border-default px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          →
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 text-center font-label text-label-md uppercase text-secondary">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-2">
            {day}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 border-l border-t border-default">
        {days.map((day, index) => {
          if (day === null) {
            return (
              <span
                key={`blank-${index}`}
                aria-hidden="true"
                className="min-h-14 border-b border-r border-default bg-background-secondary/40 md:min-h-20"
              />
            );
          }
          const cellDate = isoDate(new Date(month.getFullYear(), month.getMonth(), day));
          const dayEvents = eventsByDate.get(cellDate) ?? [];
          const isSelected = selectedDate === cellDate;
          const isToday = today === cellDate;
          return (
            <button
              key={day}
              type="button"
              aria-label={`Select day ${day}`}
              aria-pressed={isSelected}
              onClick={() => chooseDay(day)}
              className={`relative flex min-h-14 flex-col items-start gap-1 border-b border-r border-default p-2 text-left align-top transition-colors hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold md:min-h-20 ${
                isSelected ? 'bg-navy text-white' : 'bg-surface text-primary'
              }`}
            >
              <span
                className={`font-label text-label-md ${
                  isToday && !isSelected
                    ? 'rounded-full bg-gold px-1.5 py-0.5 font-bold text-navy'
                    : isToday
                      ? 'font-bold'
                      : ''
                }`}
              >
                {day}
              </span>
              {dayEvents.length > 0 && (
                <span className="flex w-full flex-col gap-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <span
                      key={event.slug}
                      className={`hidden truncate rounded-sm px-1.5 py-0.5 font-label text-label-sm md:block ${
                        isSelected
                          ? 'bg-gold text-navy'
                          : 'border border-gold/60 bg-gold/15 text-primary'
                      }`}
                    >
                      {event.title}
                    </span>
                  ))}
                  {dayEvents.length > 2 && (
                    <span
                      className={`hidden font-label text-label-sm md:block ${isSelected ? 'text-pale' : 'text-secondary'}`}
                    >
                      +{dayEvents.length - 2} more
                    </span>
                  )}
                  <span
                    aria-label="Event scheduled"
                    className="absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold md:hidden"
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-label-md text-secondary">
          Selected date: <time dateTime={selectedDate}>{selectedDate}</time>
        </p>
        {nextEvent && (
          <button
            type="button"
            onClick={jumpToNextEvent}
            className="font-label text-label-md text-accent-label underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Jump to{' '}
            {formatMonth(
              new Date(
                Number(nextEvent.date.slice(0, 4)),
                Number(nextEvent.date.slice(5, 7)) - 1,
                1,
              ),
            )}{' '}
            ›
          </button>
        )}
      </div>
      <div className="mt-4 border-t border-default pt-4">
        <h3 className="font-label text-label-md uppercase tracking-widest text-accent-label">
          Events on {selectedDate}
        </h3>
        {selectedEvents.length ? (
          <ul className="mt-3 space-y-2">
            {selectedEvents.map((event) => (
              <li key={event.slug} className="flex items-baseline justify-between gap-3">
                <Link
                  to={`/events/${event.slug}`}
                  className="font-title text-title-md text-primary underline-offset-4 hover:underline"
                >
                  {event.title}
                </Link>
                <span className="shrink-0 font-label text-label-sm uppercase text-accent-label">
                  {event.category}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-body-md text-secondary">No events are scheduled on this date.</p>
        )}
      </div>
    </section>
  );
}
