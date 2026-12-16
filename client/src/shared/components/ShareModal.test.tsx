import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import { sharePageNative } from '../utils/sharePage';

function setNavigatorProperty(name: string, value: unknown) {
  Object.defineProperty(window.navigator, name, {
    value,
    configurable: true,
  });
}

afterEach(() => {
  Reflect.deleteProperty(window.navigator, 'share');
  Reflect.deleteProperty(window.navigator, 'canShare');
  Reflect.deleteProperty(window.navigator, 'clipboard');
  vi.restoreAllMocks();
});

describe('Share button', () => {
  it('uses the Web Share API with the current page URL when available', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    setNavigatorProperty('share', share);
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: /Discipline in motion/i }, { timeout: 5000 });

    await user.click(screen.getAllByRole('button', { name: 'Share ›' })[0] as HTMLElement);

    expect(share).toHaveBeenCalledWith({
      title: 'Cuttack District Wushu Association',
      text: expect.stringContaining('Cuttack District Wushu Association'),
      url: window.location.href,
    });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows fallback share options when native sharing is unavailable', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: /Discipline in motion/i }, { timeout: 5000 });

    await user.click(screen.getAllByRole('button', { name: 'Share ›' })[0] as HTMLElement);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    const encodedUrl = encodeURIComponent(window.location.href);
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      expect.stringContaining(`https://wa.me/?text=`),
    );
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href');
    expect(screen.getByRole('link', { name: /Facebook/ })).toHaveAttribute(
      'href',
      `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    );
    expect(screen.getByRole('link', { name: /X \(Twitter\)/ })).toHaveAttribute(
      'href',
      expect.stringContaining('https://twitter.com/intent/tweet?'),
    );
    expect(screen.getByRole('link', { name: /Email/ })).toHaveAttribute(
      'href',
      expect.stringContaining(
        `mailto:?subject=${encodeURIComponent('Cuttack District Wushu Association')}`,
      ),
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('copies the current page URL and confirms with Link copied!', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: /Discipline in motion/i }, { timeout: 5000 });
    await user.click(screen.getAllByRole('button', { name: 'Share ›' })[0] as HTMLElement);
    await screen.findByRole('dialog');
    setNavigatorProperty('clipboard', { writeText });

    await user.click(screen.getByRole('button', { name: /Copy Link/ }));
    expect(await screen.findByText('Link copied!')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });

  it('reports a cancelled native share without surfacing an error outcome', async () => {
    setNavigatorProperty(
      'share',
      vi.fn().mockRejectedValue(new DOMException('cancelled', 'AbortError')),
    );
    await expect(sharePageNative()).resolves.toBe('cancelled');
  });

  it('reports unavailable when native sharing rejects for another reason', async () => {
    setNavigatorProperty('share', vi.fn().mockRejectedValue(new Error('not allowed')));
    await expect(sharePageNative()).resolves.toBe('unavailable');
  });
});
