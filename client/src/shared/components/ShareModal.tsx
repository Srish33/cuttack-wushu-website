import { useState } from 'react';
import { ModalDialog } from './ModalDialog';
import { getShareLinks } from '../utils/sharePage';

const optionClass =
  'flex w-full items-center gap-3 rounded border border-default bg-surface px-4 py-3 text-left font-label text-label-lg text-primary transition-colors hover:border-gold hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold active:bg-background-secondary';

export function ShareModal({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState('');
  const url = window.location.href;
  const links = getShareLinks(url);

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else if (!fallbackCopy(url)) {
        throw new Error('Clipboard unavailable');
      }
      setMessage('Link copied!');
    } catch {
      setMessage('Copy failed — select the link below to copy it manually.');
    }
  }

  return (
    <ModalDialog title="Share the website" onClose={onClose}>
      <p className="text-body-md text-secondary">
        Share the Cuttack District Wushu Association website with friends and fellow Wushu
        enthusiasts.
      </p>
      <div className="mt-5 space-y-2">
        <button type="button" onClick={copyLink} className={optionClass}>
          <span aria-hidden="true" className="material-symbols-outlined text-gold">
            link
          </span>
          Copy Link
        </button>
        <a href={links.whatsapp} target="_blank" rel="noreferrer" className={optionClass}>
          <span aria-hidden="true" className="material-symbols-outlined text-gold">
            chat
          </span>
          WhatsApp
        </a>
        <a href={links.facebook} target="_blank" rel="noreferrer" className={optionClass}>
          <span aria-hidden="true" className="material-symbols-outlined text-gold">
            thumb_up
          </span>
          Facebook
        </a>
        <a href={links.x} target="_blank" rel="noreferrer" className={optionClass}>
          <span aria-hidden="true" className="material-symbols-outlined text-gold">
            alternate_email
          </span>
          X (Twitter)
        </a>
        <a href={links.email} className={optionClass}>
          <span aria-hidden="true" className="material-symbols-outlined text-gold">
            mail
          </span>
          Email
        </a>
      </div>
      <label className="mt-5 block font-semibold font-label text-label-md text-primary">
        Page link
        <input
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
          className="mt-2 block w-full rounded border border-default bg-input px-3 py-2 text-body-md text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        />
      </label>
      {message && (
        <p role="status" className="mt-3 text-body-md text-primary">
          {message}
        </p>
      )}
    </ModalDialog>
  );
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
