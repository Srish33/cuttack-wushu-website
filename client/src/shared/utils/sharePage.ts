export const SHARE_TITLE = 'Cuttack District Wushu Association';
export const SHARE_TEXT =
  'Discover Wushu in Cuttack — the official website of the Cuttack District Wushu Association.';

export type ShareOutcome = 'shared' | 'cancelled' | 'unavailable';

export function getShareLinks(url: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${SHARE_TEXT} ${url}`);
  return {
    whatsapp: `https://wa.me/?text=${encodedText}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(SHARE_TEXT)}`,
    email: `mailto:?subject=${encodeURIComponent(SHARE_TITLE)}&body=${encodedText}`,
  };
}

export async function sharePageNative(): Promise<ShareOutcome> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return 'unavailable';
  }
  const data = { title: SHARE_TITLE, text: SHARE_TEXT, url: window.location.href };
  if (typeof navigator.canShare === 'function' && !navigator.canShare(data)) {
    return 'unavailable';
  }
  try {
    await navigator.share(data);
    return 'shared';
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError'
      ? 'cancelled'
      : 'unavailable';
  }
}
