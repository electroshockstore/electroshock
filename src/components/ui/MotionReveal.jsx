import { createElement, useEffect, useRef, useState } from 'react';

// Estado inicial por variante (antes vivia en framer-motion via useMotionReveal).
const HIDDEN_TRANSFORMS = {
  'fade-in': 'none',
  'slide-up': 'translateY(50px)',
  'slide-down': 'translateY(-50px)',
  'slide-left': 'translateX(50px)',
  'slide-right': 'translateX(-50px)',
  scale: 'scale(0.92)',
  'scale-up': 'scale(0.85)',
  'slide-scale': 'translateY(40px) scale(0.95)',
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveal on scroll sin dependencia de animacion: IntersectionObserver +
 * transicion CSS. Misma API publica que la version con framer-motion
 * (animation, delay/duration en segundos, `as`, className, props extra).
 */
const MotionReveal = ({
  animation = 'fade-in',
  delay = 0,
  duration = 0.6,
  as = 'div',
  children,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return undefined;
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  const hiddenTransform = HIDDEN_TRANSFORMS[animation] ?? HIDDEN_TRANSFORMS['fade-in'];
  const reduced = prefersReducedMotion();

  return createElement(
    as,
    {
      ...props,
      ref,
      className,
      style: {
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : hiddenTransform,
        transition: reduced
          ? undefined
          : `opacity ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s, transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s`,
        willChange: visible ? undefined : 'opacity, transform',
      },
    },
    children
  );
};

export default MotionReveal;
