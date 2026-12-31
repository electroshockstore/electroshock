import { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { canObserveTextMotion, observeViewportEntry } from './textMotionObserver';
import './motion.css';

const MotionReveal = ({
  animation = 'fade-in', delay = 0, duration = 0.6, as = 'div',
  replay = false, disabled = false, children, className = '', style, ...props
}) => {
  const ref = useRef(null);
  const [phase, setPhase] = useState('initial');

  useLayoutEffect(() => {
    if (disabled) return;
    const element = ref.current;
    if (!element || !canObserveTextMotion()) return;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    if (element.getBoundingClientRect().top >= viewportHeight * 0.92) setPhase('leave');
  }, [disabled]);

  useEffect(() => {
    if (disabled) return undefined;
    const element = ref.current;
    if (!element || !canObserveTextMotion()) return undefined;
    let unsubscribe;
    unsubscribe = observeViewportEntry(element, {
      onEnter: () => {
        setPhase('enter');
        if (!replay) unsubscribe?.();
      },
      onLeave: replay ? () => setPhase('leave') : undefined,
    });
    return () => unsubscribe?.();
  }, [replay, disabled]);

  const effectivePhase = disabled ? 'enter' : phase;

  return createElement(as, {
    ...props, ref,
    className: `motion-reveal ${className}`,
    'data-motion': animation,
    'data-phase': effectivePhase,
    style: {
      ...style, '--motion-duration': `${duration}s`, '--motion-delay': `${delay}s`,
      ...(effectivePhase !== 'leave' ? { opacity: 1, transform: 'none' } : {}),
    },
  }, children);
};

export default MotionReveal;
