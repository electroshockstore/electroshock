import { describe, it, expect, afterEach, vi } from 'vitest';
import { isSafeExternalUrl, openExternalUrl } from '../openExternalUrl';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('isSafeExternalUrl', () => {
  it('allows https, mailto and tel', () => {
    expect(isSafeExternalUrl('https://wa.me/5491125718382')).toBe(true);
    expect(isSafeExternalUrl('mailto:hola@electroshock.com.ar')).toBe(true);
    expect(isSafeExternalUrl('tel:+5491125718382')).toBe(true);
  });

  it('rejects dangerous or unsupported protocols', () => {
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeExternalUrl('file:///etc/passwd')).toBe(false);
  });

  it('rejects relative and protocol-relative urls', () => {
    expect(isSafeExternalUrl('/producto/xyz')).toBe(false);
    expect(isSafeExternalUrl('//evil.com/phish')).toBe(false);
    expect(isSafeExternalUrl('evil.com/phish')).toBe(false);
    expect(isSafeExternalUrl('./relativo')).toBe(false);
    expect(isSafeExternalUrl('?text=hola')).toBe(false);
  });

  it('rejects empty and non-string values', () => {
    expect(isSafeExternalUrl('')).toBe(false);
    expect(isSafeExternalUrl('   ')).toBe(false);
    expect(isSafeExternalUrl(null)).toBe(false);
    expect(isSafeExternalUrl(undefined)).toBe(false);
  });
});

describe('openExternalUrl', () => {
  it('opens with noopener,noreferrer and clears opener', () => {
    const fakeWindow = { opener: {} };
    const open = vi.fn(() => fakeWindow);
    vi.stubGlobal('window', { open, location: { origin: 'https://electroshock.com.ar' } });

    openExternalUrl('https://wa.me/5491125718382');

    expect(open).toHaveBeenCalledWith(
      'https://wa.me/5491125718382',
      '_blank',
      'noopener,noreferrer'
    );
    expect(fakeWindow.opener).toBeNull();
  });

  it('does not open unsafe urls', () => {
    const open = vi.fn();
    vi.stubGlobal('window', { open, location: { origin: 'https://electroshock.com.ar' } });

    openExternalUrl('javascript:alert(1)');

    expect(open).not.toHaveBeenCalled();
  });
});
