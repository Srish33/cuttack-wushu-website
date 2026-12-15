import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import GalleryPage from './GalleryPage';

describe('GalleryPage', () => {
  it('updates the stacked showcase spread and counter with its navigation controls', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('1 / 6')).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Open photo: 30th Odisha State Wushu Championship, 2024',
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByText('2 / 6')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Open photo: Sanda bout competitor in blue' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Previous' }));

    expect(await screen.findByText('1 / 6')).toBeInTheDocument();
  });
});
