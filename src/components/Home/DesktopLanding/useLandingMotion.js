import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import { useIsDesktop } from '../../../hooks/useMediaQuery';

export const useLandingEnabled = () => {
  const isDesktop = useIsDesktop();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compute = () => {
      const low =
        document.documentElement.classList.contains('perf-low') ||
        document.documentElement.classList.contains('is-low-end');
      const ios = document.body.classList.contains('is-ios');
      setEnabled(isDesktop && !mq.matches && !low && !ios);
    };
    compute();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', compute);
    }
    const obs = new MutationObserver(compute);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => {
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', compute);
      }
      obs.disconnect();
    };
  }, [isDesktop]);

  return enabled;
};

export const useParallaxY = (from = 50, to = -50) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  return { ref, y };
};
