import { useEffect } from 'react';
import { detectPerformance } from '../constants/platform';

export const usePerformanceOptimization = () => {
  useEffect(() => {
    const performance = detectPerformance();
    const html = document.documentElement;

    html.classList.remove('perf-low', 'perf-medium', 'perf-high');
    html.classList.add(`perf-${performance.tier}`);

    if (performance.isLowEnd) {
      html.classList.add('is-low-end');
    } else {
      html.classList.remove('is-low-end');
    }

    if (import.meta.env.DEV) {
      console.log(`[Performance] Tier: ${performance.tier} - Optimizations applied`);
    }

    return () => {
      html.classList.remove('perf-low', 'perf-medium', 'perf-high', 'is-low-end');
    };
  }, []);
};

export default usePerformanceOptimization;
