import PropTypes from 'prop-types';

/** Selector de producto: miniaturas cuadradas bajo el countdown. */
const ProductThumbs = ({ items, activeIndex, onSelect }) => (
  <div className="mt-3 flex items-end gap-2 overflow-x-auto p-1" role="group" aria-label="Elegir producto">
    {items.map((entry, index) => {
      const active = index === activeIndex;

      return (
        <button
          key={entry.id}
          type="button"
          aria-label={`Destacar ${entry.name}`}
          aria-pressed={active}
          onClick={() => onSelect(index)}
          className={`relative h-[clamp(4.5rem,11vh,7rem)] w-[clamp(4.5rem,11vh,7rem)] shrink-0 border-2 p-1.5 transition ${
            active
              ? 'border-[#0e0e0e] bg-[#c8f519] shadow-[3px_3px_0_0_#0e0e0e]'
              : 'border-[#9e9e9e] bg-[#f6f6f6] hover:border-black/40'
          }`}
        >
          <img src={entry.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
          <span
            aria-hidden="true"
            className="landing-pixel absolute left-1 top-1 bg-[#0e0e0e] px-1 py-0.5 text-[8px] leading-none text-[#c8f519]"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </button>
      );
    })}
  </div>
);

ProductThumbs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      image: PropTypes.string,
    })
  ).isRequired,
  activeIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default ProductThumbs;
