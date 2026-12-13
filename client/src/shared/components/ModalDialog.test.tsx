import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModalDialog } from './ModalDialog';

function ModalHarness() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open modal
      </button>
      {isOpen && (
        <ModalDialog title="Test dialog" onClose={() => setIsOpen(false)}>
          <button type="button">Dialog action</button>
        </ModalDialog>
      )}
    </>
  );
}

describe('ModalDialog', () => {
  it('moves focus into the dialog, traps tab navigation, and restores focus on close', async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    const opener = screen.getByRole('button', { name: 'Open modal' });
    await user.click(opener);
    const dialog = screen.getByRole('dialog');
    const closeButton = screen.getByRole('button', { name: 'Close dialog' });
    const actionButton = screen.getByRole('button', { name: 'Dialog action' });

    expect(dialog).toHaveFocus();
    await user.tab();
    expect(closeButton).toHaveFocus();
    await user.tab({ shift: true });
    expect(actionButton).toHaveFocus();
    await user.tab();
    expect(closeButton).toHaveFocus();
    await user.click(closeButton);
    expect(opener).toHaveFocus();
  });
});
