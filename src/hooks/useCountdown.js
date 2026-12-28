import { useCallback, useEffect, useState } from 'react';

export const useCountdown = (targetMs, durationMs) => {
  const calc = useCallback(() => {
    const diff = Math.max(0, targetMs - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      remainingRatio: durationMs > 0 ? Math.min(1, diff / durationMs) : 0,
      minuteRatio: durationMs > 0 ? Math.min(1, Math.ceil(diff / 60000) / Math.ceil(durationMs / 60000)) : 0,
      expired: diff <= 0,
    };
  }, [targetMs, durationMs]);

  const [timeLeft, setTimeLeft] = useState(calc);

  useEffect(() => {
    let id;
    const update = () => {
      const next = calc();
      setTimeLeft(next);
      if (next.expired || document.hidden) {
        clearInterval(id);
        id = undefined;
      } else if (!id) {
        id = setInterval(update, 1000);
      }
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', update);
    };
  }, [calc]);

  return timeLeft;
};

export default useCountdown;
