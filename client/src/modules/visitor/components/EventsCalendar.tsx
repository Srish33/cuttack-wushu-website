import { useMemo, useState } from 'react';
import type { CalendarEvent } from '../types/content';

function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);
}

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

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

  const eventDates = new Set(events.map((event) => event.date));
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
    <section
      aria-label="Event calendar"
      className="rounded border border-light-border-default bg-light-surface p-5 dark:border-dark-border-default dark:bg-dark-surface"
    >
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => moveMonth(-1)}
          className="rounded border border-light-border-default px-3 py-2 dark:border-dark-border-default"
        >
          ←
        </button>
        <h2 aria-live="polite" className="font-title text-title-lg">
          {formatMonth(month)}
        </h2>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => moveMonth(1)}
          className="rounded border border-light-border-default px-3 py-2 dark:border-dark-border-default"
        >
          →
        </button>
      </div>
      <div className="mt-5 grid grid-cols-7 gap-1 text-center font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
          <span key={day} className="py-2">
            {day}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) =>
          day === null ? (
            <span key={`blank-${index}`} />
          ) : (
            <button
              key={day}
              type="button"
              aria-label={`Select day ${day}`}
              aria-pressed={
                selectedDate === isoDate(new Date(month.getFullYear(), month.getMonth(), day))
              }
              onClick={() => chooseDay(day)}
              className={`relative rounded py-2 text-body-md hover:bg-light-background-secondary dark:hover:bg-dark-background-secondary ${selectedDate === isoDate(new Date(month.getFullYear(), month.getMonth(), day)) ? 'bg-navy text-white dark:bg-amber dark:text-navy' : ''}`}
            >
              {day}
              {eventDates.has(isoDate(new Date(month.getFullYear(), month.getMonth(), day))) && (
                <span
                  aria-label="Event scheduled"
                  className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold"
                />
              )}
            </button>
          ),
        )}
      </div>
      {nextEvent && (
        <button
          type="button"
          onClick={jumpToNextEvent}
          className="mt-4 font-label text-label-md text-light-accent-label underline dark:text-dark-accent-label"
        >
          Jump to{' '}
          {formatMonth(
            new Date(Number(nextEvent.date.slice(0, 4)), Number(nextEvent.date.slice(5, 7)) - 1, 1),
          )}{' '}
          ›
        </button>
      )}
      <p className="mt-4 text-label-md text-light-text-secondary dark:text-dark-text-secondary">
        Selected date: <time dateTime={selectedDate}>{selectedDate}</time>
      </p>
    </section>
  );
}
