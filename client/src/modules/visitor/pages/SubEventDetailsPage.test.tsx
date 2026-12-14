import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getEventSubEvent } from '../services/eventsService';
import type { CalendarEvent, EventSubEvent } from '../types/content';
import SubEventDetailsPage from './SubEventDetailsPage';

vi.mock('../services/eventsService', () => ({
  getEventSubEvent: vi.fn(),
}));

const event: CalendarEvent = {
  slug: 'verified-event',
  title: 'Verified event',
  date: '2025-01-01',
  category: 'Competition',
  description: 'Parent event description',
  image: '',
  subEvents: [],
};

const subEvent: EventSubEvent = {
  slug: 'sanda-finals',
  title: 'Sanda finals',
  description: 'Verified session details.',
};

function renderSubEvent(subSlug: string) {
  return render(
    <MemoryRouter initialEntries={[`/events/verified-event/sub-events/${subSlug}`]}>
      <Routes>
        <Route path="/events/:slug/sub-events/:subSlug" element={<SubEventDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('SubEventDetailsPage', () => {
  beforeEach(() => {
    vi.mocked(getEventSubEvent).mockResolvedValue({ event, subEvent });
  });

  it('renders only the verified sub-event details', async () => {
    renderSubEvent('sanda-finals');
    expect(await screen.findByRole('heading', { name: 'Sanda finals' })).toBeInTheDocument();
    expect(screen.getByText('Verified session details.')).toBeInTheDocument();
  });

  it('does not render a sub-event title from an unverified URL slug', async () => {
    vi.mocked(getEventSubEvent).mockResolvedValue(null);
    renderSubEvent('invented-division');
    expect(await screen.findByRole('heading', { name: 'Sub-event not found' })).toBeInTheDocument();
    expect(screen.queryByText('Invented division')).not.toBeInTheDocument();
  });
});
