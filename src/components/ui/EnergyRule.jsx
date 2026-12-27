import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import EnergyLine from './EnergyLine';
import { observeTextMotion } from './textMotionObserver';
import { isBootPhase, isInInitialViewport } from '../../utils/firstPaint';
import './energyRule.css';

const RULE_PATH = 'M0 4L100 4';
const RULE_WIDTHS = { tail: 5, body: 2.2, head: 1.1 };

/**
 * Thin decorative rule with the shared energy flow. Use once per section
 * header/footer: it energizes once when entering the viewport.
 */
const EnergyRule = ({
  className = '',
  loop = false,
  duration = 2.4,
  delay = 0,
  colors,
  widths,
}) => {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  const [skip, setSkip] = useState(false);

  useLayoutEffect(() => {
    if (isBootPhase() && isInInitialViewport(ref.current)) setSkip(true);
  }, []);

  useEffect(() => {
    if (skip || run) return undefined;
    return observeTextMotion(ref.current, () => setRun(true));
  }, [skip, run]);

  return (
    <span
      ref={ref}
      className={`energy-rule${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <line className="energy-rule__rail" x1="0" y1="4" x2="100" y2="4" />
        {!skip && run && (
          <EnergyLine
            d={RULE_PATH}
            duration={duration}
            delay={delay}
            once={!loop}
            nonScalingStroke
            colors={colors}
            widths={{ ...RULE_WIDTHS, ...widths }}
          />
        )}
      </svg>
    </span>
  );
};

export default EnergyRule;
