import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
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

  it('expands and collapses the all-members list from View All Members', async () => {
    const user = userEvent.setup();
    render(<AboutPage />);
    await screen.findByRole('heading', { name: 'About Us' });

    const toggle = screen.getByRole('button', { name: 'View All Members' });
    await user.click(toggle);
    expect(screen.getByRole('heading', { name: 'All members' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show Less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Show Less' }));
    expect(screen.queryByRole('heading', { name: 'All members' })).toBeNull();
    expect(screen.getByRole('button', { name: 'View All Members' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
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
