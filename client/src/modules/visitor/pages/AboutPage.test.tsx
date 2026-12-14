import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('renders the About Us hero, mission and exact discipline descriptions', async () => {
    render(<AboutPage />);

    expect(await screen.findByRole('heading', { name: 'About Us' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our Mission' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our Vision' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Taolu consists of choreographed martial arts routines involving stances, kicks, punches, jumps, balance and coordinated movements.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Sanda is a competitive combat discipline involving striking techniques such as punches and kicks, along with wrestling-style throws and takedowns.',
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/From tradition to competitive sport/i)).toBeNull();
    expect(screen.queryByText(/Verification details pending/i)).toBeNull();
  });

  it('scrolls to the complete members section from View All Members', async () => {
    const scrollIntoView = vi.mocked(HTMLElement.prototype.scrollIntoView);
    scrollIntoView.mockClear();
    const user = userEvent.setup();
    render(<AboutPage />);
    await screen.findByRole('heading', { name: 'About Us' });

    await user.click(screen.getByRole('button', { name: 'View All Members' }));
    expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
  });

  it('opens a member details dialog with demo contact information', async () => {
    const user = userEvent.setup();
    render(<AboutPage />);
    await screen.findByRole('heading', { name: 'About Us' });

    const presidentCards = await screen.findAllByRole('button', {
      name: 'View details for Arjun Demo, President',
    });
    const firstPresidentCard = presidentCards[0];
    if (!firstPresidentCard) throw new Error('President member card not found');
    await user.click(firstPresidentCard);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('president@example.com')).toBeInTheDocument();
    expect(within(dialog).getByText(/Demo biography placeholder/)).toBeInTheDocument();
  });

  it('opens a certificate preview dialog from View Certificate', async () => {
    const user = userEvent.setup();
    render(<AboutPage />);
    await screen.findByRole('heading', { name: 'About Us' });

    const [firstViewButton] = await screen.findAllByRole('button', {
      name: 'View Certificate →',
    });
    if (!firstViewButton) throw new Error('View Certificate button not found');
    await user.click(firstViewButton);

    const dialog = await screen.findByRole('dialog');
    expect(
      within(dialog).getByRole('heading', { name: 'Affiliation Certificate (Demo)' }),
    ).toBeInTheDocument();
  });
});
