import { useState } from 'react';

export const useIsIOS = () => {
  const [isIOS] = useState(() => {
    if (typeof window === 'undefined') return false;
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  });
  return isIOS;
};
