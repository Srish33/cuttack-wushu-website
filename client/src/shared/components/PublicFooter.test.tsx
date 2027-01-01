import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PublicFooter } from './PublicFooter';

describe('PublicFooter', () => {
  it('restores identity, explore, contact, social and copyright sections from content records', async () => {
    render(
      <MemoryRouter>
        <PublicFooter />
      </MemoryRouter>,
    );

    const logo = await screen.findByRole('img', { name: 'CDWA crest' });
    expect(logo).toHaveAttribute('src', '/assets/images/logo/cdwa-crest-logo.webp');
    expect(logo).toHaveAttribute('width', '96');
    expect(logo).toHaveAttribute('height', '96');
    expect(
      await screen.findByRole('heading', { name: 'Cuttack District Wushu Association' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Promoting Wushu in Cuttack, Odisha.')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Explore' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'FAQs' })).toHaveAttribute('href', '/faqs');

    expect(await screen.findByRole('heading', { name: 'Get in touch' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact the Association →' })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(screen.getByRole('link', { name: '+91 90000 00006' })).toHaveAttribute(
      'href',
      'tel:+919000000006',
    );
    expect(screen.getByRole('link', { name: 'prasadnayak2941@gmail.com' })).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Social media' })).toBeInTheDocument();
    for (const label of ['Instagram', 'Facebook', 'X', 'YouTube']) {
      expect(
        screen.getByRole('img', { name: `${label} profile not yet published` }),
      ).toBeInTheDocument();
    }

    const copyright = await screen.findByText(/All rights reserved\./);
    expect(copyright.textContent).toMatch(
      new RegExp(
        `© ${new Date().getFullYear()} Cuttack District Wushu Association\\. All rights reserved\\.`,
      ),
    );
  });
});
