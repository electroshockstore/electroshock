import { createElement, useEffect, useRef, useState } from 'react';
import './motion.css';

// Share one observer for all reveals. Unobserve completed one-shot reveals.
const listeners = new Map();
let observer;
const subscribe = (element, callback) => {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => listeners.get(entry.target)?.(entry.isIntersecting));
    }, { threshold: 0.08 });
  }
  listeners.set(element, callback);
  observer.observe(element);
  return () => {
    listeners.delete(element);
    observer?.unobserve(element);
    if (!listeners.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
};

const MotionReveal = ({
  animation = 'fade-in', delay = 0, duration = 0.6, as = 'div',
  replay = false, children, className = '', style, ...props
}) => {
  const ref = useRef(null);
  const [phase, setPhase] = useState('initial');

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;
    let unsubscribe;
    unsubscribe = subscribe(element, (visible) => {
      setPhase(visible ? 'enter' : 'leave');
      if (visible && !replay) unsubscribe?.();
    });
    return () => unsubscribe?.();
  }, [replay]);

  return createElement(as, {
    ...props, ref,
    className: `motion-reveal ${className}`,
    'data-motion': animation,
    'data-phase': phase,
    style: {
      ...style, '--motion-duration': `${duration}s`, '--motion-delay': `${delay}s`,
      ...(phase !== 'leave' ? { opacity: 1, transform: 'none' } : {}),
    },
  }, children);
};

export default MotionReveal;
