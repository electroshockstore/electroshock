import CTAPill from './CTAPill';

const OffsetGlowCTA = ({
  label,
  caption,
  prefix,
  suffix,
  circleIcon,
  onClick,
  breathe = false,
  disabled = false,
  variant = 'carbon',
  size = 'md',
  flat = false,
  className = '',
  frontClassName = '',
  labelClassName = '',
  circleClassName = '',
  style,
  ariaLabel,
}) => {
  return (
    <span className={`ogc ${breathe ? 'ogc-breathe' : ''} ${className}`} style={style}>
      <span className="ogc-back" aria-hidden="true" />
      <CTAPill
        variant={variant}
        size={size}
        flat={flat}
        label={label}
        caption={caption}
        prefix={prefix}
        suffix={suffix}
        circleIcon={circleIcon}
        onClick={onClick}
        ariaLabel={ariaLabel}
        disabled={disabled}
        labelClassName={labelClassName}
        circleClassName={`${breathe ? 'ogc-breath-icon' : ''} ${disabled ? 'opacity-40' : ''} ${circleClassName}`}
        className={`ogc-front relative ${frontClassName}`}
      />
    </span>
  );
};

export default OffsetGlowCTA;
