import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { visitorContent } from '../data/visitorData';
import { useVisitorContent } from '../hooks/useVisitorContent';
import GalleryPage from './GalleryPage';

vi.mock('../hooks/useVisitorContent', () => ({
  useVisitorContent: vi.fn(),
}));

describe('GalleryPage', () => {
  beforeEach(() => {
    vi.mocked(useVisitorContent).mockReturnValue({
      data: visitorContent,
      isLoading: false,
      error: null,
    });
  });
  it('updates the photo journal stage and counter with its navigation controls', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('01 / 07')).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Open photo: 30th Odisha State Wushu Championship, 2024',
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next gallery photo' }));

    expect(screen.getByText('02 / 07')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Open photo: Sanda bout competitor in blue' }),
    ).toBeInTheDocument();
  });
});
