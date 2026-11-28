import { ArrowRight } from 'lucide-react';

const HARD =
  'border-2 border-slate-900 shadow-[4px_4px_0_0_#0f172a] ' +
  'hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#0f172a] ' +
  'active:translate-x-[4px] active:translate-y-[4px] active:shadow-none';

const HARD_FLAT = 'border-2 border-slate-900';

const LINE = 'border-2 border-cyber-line hover:border-cyber-lime';

const VARIANTS = {
  light: {
    pill: 'bg-white text-[#0a0a0f]',
    circle: 'bg-[#0a0a0f] text-white border-2 border-[#0a0a0f]',
    edge: 'hard',
  },
  lime: {
    pill: 'bg-cyber-lime text-cyber-bg',
    circle: 'bg-cyber-bg text-cyber-lime',
    edge: 'hard',
  },
  dark: {
    pill: 'bg-cyber-surface text-white',
    circle: 'bg-cyber-cyan text-cyber-bg',
    edge: 'line',
  },
  carbon: {
    pill: 'bg-cyber-surface text-white',
    circle: 'bg-cyber-lime text-cyber-bg',
    edge: 'line',
  },
  blue: {
    pill: 'bg-blue-600 text-white',
    circle: 'bg-white text-slate-900 border-2 border-slate-900',
    edge: 'hard',
  },
  brand: {
    pill: 'bg-blue-600 text-white',
    circle: 'bg-white text-slate-900 border-2 border-slate-900',
    edge: 'hard',
  },
  green: {
    pill: 'bg-green-500 text-slate-900',
    circle: 'bg-white text-slate-900 border-2 border-slate-900',
    edge: 'hard',
  },
  bare: {
    pill: '',
    circle: 'bg-cyber-cyan text-cyber-bg',
    edge: 'none',
  },
};

const SIZES = {
  sm: {
    pill: 'gap-2.5 pl-3.5 pr-2 py-2 text-xs',
    circle: 'h-7 w-7',
    icon: 'h-3.5 w-3.5',
  },
  md: {
    pill: 'gap-3 pl-5 pr-2.5 py-2.5 text-sm',
    circle: 'h-9 w-9',
    icon: 'h-4 w-4',
  },
  lg: {
    pill: 'gap-3 pl-6 pr-3 py-3 text-base',
    circle: 'h-10 w-10',
    icon: 'h-5 w-5',
  },
};

const getEdge = (edge, flat) => {
  if (edge === 'none') return '';
  if (edge === 'line') return LINE;
  return flat ? HARD_FLAT : HARD;
};

const CTAPill = ({
  label,
  caption,
  prefix,
  suffix,
  circleIcon,
  circleClassName = '',
  variant = 'lime',
  size = 'md',
  flat = false,
  className = '',
  labelClassName = '',
  style,
  onClick,
  type = 'button',
  ariaLabel,
  disabled = false,
  ...rest
}) => {
  const v = VARIANTS[variant] || VARIANTS.lime;
  const s = SIZES[size] || SIZES.md;

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      style={style}
      {...rest}
      className={
        `group inline-flex items-center justify-between font-black uppercase tracking-wide ` +
        `transition-all duration-150 ` +
        `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ` +
        `disabled:pointer-events-none disabled:opacity-50 ` +
        `${v.pill} ${s.pill} ${getEdge(v.edge, flat)} ${className}`
      }
    >
      <span className="flex min-w-0 items-center gap-2.5">
        {prefix}
        <span className={`flex min-w-0 flex-col items-start gap-1 leading-none ${labelClassName}`}>
          {caption && (
            <span className="font-mono text-[10px] font-bold leading-none tracking-[0.14em] opacity-75">
              {caption}
            </span>
          )}
          <span className="truncate leading-none">{label}</span>
        </span>
      </span>
      {suffix}
      <span
        className={`flex shrink-0 items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5 ${v.circle} ${s.circle} ${circleClassName}`}
      >
        {circleIcon || <ArrowRight className={s.icon} strokeWidth={2.5} />}
      </span>
    </button>
  );
};

export default CTAPill;