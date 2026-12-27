import './energyLine.css';

const DEFAULT_COLORS = {
  tail: '#ffd000',
  body: '#ffe600',
  head: '#fffef2',
};

const DEFAULT_WIDTHS = {
  tail: 7,
  body: 4,
  head: 2.4,
};

/**
 * Reusable energy flow along any SVG path d. Render inside an <svg>; it emits
 * the three composited stroke layers (tail, body, head) with one seamless loop.
 */
const EnergyLine = ({
  d,
  duration = 2.4,
  delay = 0,
  paused = false,
  once = false,
  nonScalingStroke = false,
  className = '',
  colors,
  widths,
}) => {
  if (!d) return null;

  const palette = { ...DEFAULT_COLORS, ...colors };
  const strokeWidths = { ...DEFAULT_WIDTHS, ...widths };
  const vectorEffect = nonScalingStroke ? 'non-scaling-stroke' : undefined;

  return (
    <g
      className={`energy-line${className ? ` ${className}` : ''}`}
      style={{
        '--energy-duration': `${duration}s`,
        '--energy-delay': `${delay}s`,
      }}
      data-paused={paused ? 'true' : undefined}
      data-once={once ? 'true' : undefined}
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength="1"
        vectorEffect={vectorEffect}
        stroke={palette.tail}
        strokeOpacity="0.45"
        strokeWidth={strokeWidths.tail}
        strokeDasharray="0.3 0.7"
      />
      <path
        d={d}
        pathLength="1"
        vectorEffect={vectorEffect}
        stroke={palette.body}
        strokeWidth={strokeWidths.body}
        strokeDasharray="0.15 0.85"
      />
      <path
        d={d}
        pathLength="1"
        vectorEffect={vectorEffect}
        stroke={palette.head}
        strokeWidth={strokeWidths.head}
        strokeDasharray="0.05 0.95"
      />
    </g>
  );
};

export default EnergyLine;
