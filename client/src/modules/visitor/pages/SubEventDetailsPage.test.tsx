import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import SubEventDetailsPage from './SubEventDetailsPage';
import { visitorContent } from '../data/visitorData';

vi.mock('../hooks/useVisitorContent', () => ({
  useVisitorContent: () => ({
    isLoading: false,
    error: null,
    data: {
      ...visitorContent,
      events: [
        {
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
        },
      ],
      albums: [],
      videos: [],
      faqs: [],
    },
  }),
}));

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
  it('renders only the verified sub-event details', async () => {
    renderSubEvent('sanda-finals');
    expect(await screen.findByRole('heading', { name: 'Sanda finals' })).toBeInTheDocument();
    expect(screen.getByText('Verified session details.')).toBeInTheDocument();
  });

  it('does not render a sub-event title from an unverified URL slug', async () => {
    renderSubEvent('invented-division');
    expect(await screen.findByRole('heading', { name: 'Sub-event not found' })).toBeInTheDocument();
    expect(screen.queryByText('Invented division')).not.toBeInTheDocument();
  });
});
