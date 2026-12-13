import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useVisitorContent } from '../hooks/useVisitorContent';
import type { AsyncState } from '../hooks/useVisitorContent';
import type { CalendarEvent, VisitorContent } from '../types/content';
import EventDetailsPage from './EventDetailsPage';

vi.mock('../hooks/useVisitorContent', () => ({
  useVisitorContent: vi.fn(),
}));

const event: CalendarEvent = {
  slug: 'verified-event',
  title: 'Verified event',
  date: '2025-01-01',
  category: 'Competition',
  description: 'Parent event description',
  image: '',
  subEvents: [
    {
      slug: 'sanda-finals',
      title: 'Sanda finals',
      description: 'Verified session details.',
    },
  ],
};

const content: VisitorContent = {
  dojos: [],
  achievements: [],
  news: [],
  events: [event],
  albums: [],
  videos: [],
  faqs: [],
};

function renderEventDetails() {
  return render(
    <MemoryRouter initialEntries={['/events/verified-event']}>
      <Routes>
        <Route path="/events/:slug" element={<EventDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('EventDetailsPage', () => {
  beforeEach(() => {
    vi.mocked(useVisitorContent).mockReturnValue({
      data: content,
      isLoading: false,
      error: null,
    } satisfies AsyncState<VisitorContent>);
  });

  it('links only to published sub-events', () => {
    renderEventDetails();
    expect(screen.getByRole('link', { name: 'Sanda finals →' })).toHaveAttribute(
      'href',
      '/events/verified-event/sub-events/sanda-finals',
    );
  });

  it('omits sub-event navigation when none are published', () => {
    vi.mocked(useVisitorContent).mockReturnValue({
      data: {
        ...content,
        events: [{ ...event, subEvents: [] }],
      },
      isLoading: false,
      error: null,
    });

    renderEventDetails();
    expect(screen.queryByRole('link', { name: /sanda finals/i })).not.toBeInTheDocument();
  });
});
