import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from './providers/ThemeProvider';
import { PublicLayout } from './layouts/PublicLayout';

describe('PublicLayout scroll behavior', () => {
  it('scrolls to hash targets and resets scroll on navigation', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.mocked(window.scrollTo);
    const scrollIntoView = vi.mocked(HTMLElement.prototype.scrollIntoView);
    scrollTo.mockClear();
    scrollIntoView.mockClear();

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/about#about-wushu']}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/about" element={<div id="about-wushu">Wushu section</div>} />
              <Route path="/contact" element={<p>Contact destination</p>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(await screen.findByText('Wushu section')).toBeInTheDocument();
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' }));

    await user.click(screen.getByRole('link', { name: 'Contact' }));
    expect(await screen.findByText('Contact destination')).toBeInTheDocument();
    await waitFor(() =>
      expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'auto' }),
    );
  });
});
