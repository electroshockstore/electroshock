import { useEffect, useRef, useState } from 'react';
import { observeReveal, unobserveReveal } from '../utils/revealObserver';

export const useRevealOnScroll = (delay = 0) => {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    const element = ref.current;
    if (!element) return;

    if (delay) element.dataset.revealDelay = String(delay);
    observeReveal(element, () => setRevealed(true));

    return () => unobserveReveal(element);
  }, [delay, revealed]);

  return [ref, revealed];
};

export default useRevealOnScroll;
