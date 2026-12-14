import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Public website shell', () => {
  it('renders the home page and toggles light/dark theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Discipline in motion/i }),
    ).toBeInTheDocument();
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(navigation).toBeInTheDocument();
    expect(within(navigation).getByRole('link', { name: 'About Association' })).toHaveAttribute(
      'href',
      '/about#about-association',
    );
    expect(within(navigation).getByRole('link', { name: 'About Wushu' })).toHaveAttribute(
      'href',
      '/about#about-wushu',
    );
    expect(screen.getByRole('link', { name: 'Explore dojos ›' })).toHaveAttribute('href', '/dojos');
    expect(screen.getByRole('link', { name: 'Explore wushu ›' })).toHaveAttribute(
      'href',
      '/#about-wushu',
    );
    expect(screen.getByRole('link', { name: 'Explore events ›' })).toHaveAttribute(
      'href',
      '/events',
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: 'Switch to dark mode' });
    expect(within(toggleButton).getByText('dark_mode')).toBeInTheDocument();
    await user.click(toggleButton);
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
    expect(screen.getByText('light_mode')).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('opens the mobile navigation and navigates to FAQs', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    expect(mobileNav).toBeVisible();
    await user.click(within(mobileNav).getByRole('link', { name: 'FAQs' }));
    expect(
      await screen.findByRole('heading', { name: /Frequently asked questions/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument();
  });

  it('closes the mobile navigation with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);
    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows a not-found page for unknown public URLs and links home', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/not-a-public-page');
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Return to home' }));
    expect(
      await screen.findByRole('heading', { name: /Discipline in motion/i }),
    ).toBeInTheDocument();
  });
});
