import { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { canObserveTextMotion, observeTextMotion } from './textMotionObserver';
import { isBootPhase, isInInitialViewport } from '../../utils/firstPaint';
import './textMotion.css';

// Use word staggering only for short, fixed copy. Dynamic text stays intact.
const TextMotion = ({
  as = 'span', variant = 'rise', when = 'mount', delay = 0,
  children, className = '', style, ...props
}) => {
  const ref = useRef(null);
  const [entered, setEntered] = useState(when === 'mount');
  const [armed, setArmed] = useState(false);
  const [skipEntrance, setSkipEntrance] = useState(
    () => when === 'mount' && isBootPhase()
  );

  useLayoutEffect(() => {
    if (when !== 'view') {
      setArmed(false);
      return;
    }
    if (isBootPhase() && isInInitialViewport(ref.current)) {
      setSkipEntrance(true);
      setEntered(true);
      setArmed(false);
      return;
    }
    setArmed(canObserveTextMotion());
  }, [when]);

  useEffect(() => {
    if (when !== 'view' || entered || skipEntrance || !ref.current) return undefined;
    if (isBootPhase() && isInInitialViewport(ref.current)) {
      setSkipEntrance(true);
      setEntered(true);
      return undefined;
    }
    return observeTextMotion(ref.current, () => setEntered(true));
  }, [when, entered, skipEntrance]);

  const pending = armed && !entered;
  const words = variant === 'words' && typeof children === 'string'
    ? children.split(/(\s+)/)
    : null;
  let wordIndex = 0;
  const content = words ? (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, index) => /\s/.test(word) ? word : (
          <span key={index} className="text-motion__word" style={{ '--word-index': Math.min(wordIndex++, 5) }}>
            {word}
          </span>
        ))}
      </span>
    </>
  ) : children;

  return createElement(as, {
    ...props,
    ref,
    className: `text-motion ${className}`,
    'data-text-motion': words ? 'words' : variant === 'words' ? 'rise' : variant,
    'data-text-pending': pending ? 'true' : undefined,
    'data-text-entered': entered ? 'true' : undefined,
    'data-text-skip': skipEntrance ? 'true' : undefined,
    style: { ...style, '--text-delay': `${Math.min(180, Math.max(0, Number(delay) || 0))}ms` },
  }, content);
};

TextMotion.propTypes = {
  as: PropTypes.elementType,
  variant: PropTypes.oneOf(['rise', 'mark', 'words']),
  when: PropTypes.oneOf(['mount', 'view']),
  delay: PropTypes.number,
  children: PropTypes.node,
  className: PropTypes.string,
  style: PropTypes.object,
};

export default TextMotion;
