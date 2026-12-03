const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:', 'tel:']);

const getBaseOrigin = () =>
  typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : 'https://localhost';

export const isSafeExternalUrl = (url) => {
  if (typeof url !== 'string' || url.trim() === '') return false;

  try {
    return ALLOWED_PROTOCOLS.has(new URL(url, getBaseOrigin()).protocol);
  } catch {
    return false;
  }
};

export const openExternalUrl = (url) => {
  if (!isSafeExternalUrl(url)) return null;
  if (typeof window === 'undefined' || typeof window.open !== 'function') return null;

  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (win) win.opener = null;

  return win;
};

export default openExternalUrl;
