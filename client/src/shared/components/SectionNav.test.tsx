import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SectionNav } from './SectionNav';

describe('SectionNav', () => {
  it('renders a button per section and scrolls to the section on click', async () => {
    const scrollIntoView = vi.mocked(HTMLElement.prototype.scrollIntoView);
    scrollIntoView.mockClear();

    render(
      <>
        <section id="news">News content</section>
        <section id="events">Events content</section>
        <SectionNav
          sections={[
            { id: 'news', label: 'News' },
            { id: 'events', label: 'Events' },
          ]}
        />
      </>,
    );

    expect(screen.getByRole('button', { name: 'Go to News' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Go to Events' }));
    expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
  });

  it('renders nothing when there are no sections', () => {
    render(<SectionNav sections={[]} />);
    expect(screen.queryByRole('navigation', { name: 'Page sections' })).not.toBeInTheDocument();
  });
});
