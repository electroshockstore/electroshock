import { useEffect } from 'react';
import { useCountdown } from '../../../hooks/useCountdown';
import FlashCountdown from './FlashCountdown';

// Keep the one-second updates local to the clock.
const SaleCountdown = ({ targetMs, durationMs, onExpired, ...props }) => {
  const timeLeft = useCountdown(targetMs, durationMs);
  useEffect(() => {
    if (timeLeft.expired) onExpired?.(targetMs);
  }, [timeLeft.expired, targetMs, onExpired]);
  return <FlashCountdown timeLeft={timeLeft} {...props} />;
};

export default SaleCountdown;
