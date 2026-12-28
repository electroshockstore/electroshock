import PropTypes from 'prop-types';
import './HeroTag.css';

const HeroTag = ({ children, size = 'md', className = '' }) => {
  const classes = ['unmask-tag', `unmask-tag--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <span className="unmask-tag-stripes" aria-hidden="true" />
      <span className="unmask-tag-label">{children}</span>
    </span>
  );
};

HeroTag.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

export default HeroTag;