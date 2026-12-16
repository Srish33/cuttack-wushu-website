import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../../app/providers/ThemeProvider';
import { PublicNavbar } from './PublicNavbar';

describe('PublicNavbar branding', () => {
  it('renders logo, association name and short name from site identity content', async () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <PublicNavbar />
        </MemoryRouter>
      </ThemeProvider>,
    );

    const logo = await screen.findByRole('img', { name: 'CDWA crest' });
    expect(logo).toHaveAttribute('src', '/assets/images/logo/cdwa-crest-logo.webp');
    expect(logo).toHaveAttribute('width', '96');
    expect(logo).toHaveAttribute('height', '96');
    expect(await screen.findByText('Cuttack District Wushu Association')).toBeInTheDocument();
    expect(screen.getByText('CDWA')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Cuttack District Wushu Association home' }),
    ).toHaveAttribute('href', '/');
  });

  it('hides on scroll down and shows on scroll up', async () => {
    const { container } = render(
      <ThemeProvider>
        <MemoryRouter>
          <PublicNavbar />
        </MemoryRouter>
      </ThemeProvider>,
    );
    await screen.findByRole('img', { name: 'CDWA crest' });
    const header = container.querySelector('header');
    expect(header).toHaveClass('translate-y-0');

    function scrollTo(y: number) {
      Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
      fireEvent.scroll(window);
    }

    scrollTo(300);
    expect(header).toHaveClass('-translate-y-full');
    scrollTo(200);
    expect(header).toHaveClass('translate-y-0');
    // Slow (trackpad-style) scrolling accumulates against the anchor.
    scrollTo(202);
    expect(header).toHaveClass('translate-y-0');
    scrollTo(205);
    expect(header).toHaveClass('-translate-y-full');
    scrollTo(203);
    expect(header).toHaveClass('-translate-y-full');
    scrollTo(200);
    expect(header).toHaveClass('translate-y-0');
    scrollTo(40);
    expect(header).toHaveClass('translate-y-0');
    scrollTo(0);
  });
});
