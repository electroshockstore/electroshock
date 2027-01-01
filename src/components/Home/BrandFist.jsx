import PropTypes from 'prop-types';
import './brandMark.css';

/**
 * Marca ElectroShock (puño del hero). Reutiliza el mismo asset que el hero:
 * AVIF en navegadores modernos (ya cacheado) con fallback WebP, sin JS extra.
 */
const BrandFist = ({ className = '' }) => (
  <picture className={`es-brand-fist ${className}`}>
    <source type="image/avif" srcSet="/images/hero/herologo-640.avif" />
    <img
      src="/images/hero/herologo-640.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      decoding="async"
      className="es-brand-fist__img"
    />
  </picture>
);

BrandFist.propTypes = {
  className: PropTypes.string,
};

export default BrandFist;
