import { useState } from 'react';
import { ModalDialog } from './ModalDialog';

export function ShareModal({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState('');
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage('Link copied.');
    } catch {
      setMessage(
        'Copy is unavailable in this browser. You can copy the address from the browser bar.',
      );
    }
  }

  return (
    <ModalDialog title="Share the website" onClose={onClose}>
      <p className="text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        Share public information from the Cuttack District Wushu Association.
      </p>
      <button
        type="button"
        onClick={copyLink}
        className="mt-5 rounded bg-light-button-primary px-4 py-3 font-label text-label-md text-white hover:bg-light-button-hover dark:bg-dark-button-primary dark:hover:bg-dark-button-hover"
      >
        Copy page link
      </button>
      {message && (
        <p
          role="status"
          className="mt-3 text-body-md text-light-text-primary dark:text-dark-text-primary"
        >
          {message}
        </p>
      )}
    </ModalDialog>
  );
}
