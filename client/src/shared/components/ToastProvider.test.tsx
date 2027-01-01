import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToastProvider } from './ToastProvider';
import { useToast } from './useToast';

function ToastTrigger({ message, kind }: { message: string; kind?: 'success' | 'error' | 'info' }) {
  const { showToast } = useToast();
  return (
    <button type="button" onClick={() => showToast(message, kind)}>
      Show toast
    </button>
  );
}

describe('ToastProvider', () => {
  it('renders a success toast with a status role', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ToastTrigger message="Saved successfully" />
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Show toast' }));

    expect(screen.getByRole('status')).toHaveTextContent('Saved successfully');
  });

  it('renders an error toast with an alert role', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ToastTrigger message="Save failed" kind="error" />
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Show toast' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Save failed');
  });

  it('throws when used outside a ToastProvider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BadToast() {
      useToast();
      return null;
    }

    expect(() => render(<BadToast />)).toThrow('useToast must be used within a ToastProvider');
    errorSpy.mockRestore();
  });
});
