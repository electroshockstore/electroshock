import { useEffect, useRef, useState } from 'react';
import { observeReveal, unobserveReveal } from '../utils/revealObserver';

export const useRevealOnScroll = (delay = 0, animate = true) => {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setRevealed(true);
      return;
    }
    if (revealed) return;
    const element = ref.current;
    if (!element) return;

    if (delay) element.dataset.revealDelay = String(delay);
    observeReveal(element, () => setRevealed(true));

    return () => unobserveReveal(element);
  }, [animate, delay, revealed]);

  return [ref, revealed];
};

export default useRevealOnScroll;
