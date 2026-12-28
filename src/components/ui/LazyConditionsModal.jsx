import { Suspense, useEffect, useRef } from 'react';
import { lazyWithRetry } from '../../utils/lazyWithRetry';

const ConditionsModal = lazyWithRetry(() => import('./ConditionsModal'));

const LazyConditionsModal = ({ isOpen, onClose }) => {
  const opened = useRef(false);
  useEffect(() => {
    if (isOpen) opened.current = true;
  }, [isOpen]);

  if (!isOpen && !opened.current) return null;
  return (
    <Suspense fallback={null}>
      <ConditionsModal isOpen={isOpen} onClose={onClose} />
    </Suspense>
  );
};

export default LazyConditionsModal;
