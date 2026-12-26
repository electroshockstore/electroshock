import PropTypes from 'prop-types';

/** Selector de producto: miniaturas cuadradas bajo el countdown. */
const ProductThumbs = ({ items, activeIndex, onSelect }) => (
  <div className="mt-3 flex gap-3 overflow-x-auto p-1" role="group" aria-label="Elegir producto">
    {items.map((entry, index) => (
      <button
        key={entry.id}
        type="button"
        aria-label={`Destacar ${entry.name}`}
        aria-pressed={index === activeIndex}
        onClick={() => onSelect(index)}
        className={`h-[clamp(3.5rem,9vh,6rem)] w-[clamp(3.5rem,9vh,6rem)] shrink-0 rounded-2xl border-2 bg-white/90 p-1.5 transition ${
          index === activeIndex ? 'border-black shadow-[0_0_0_4px_#c8f519]' : 'border-black/10 hover:border-black/40'
        }`}
      >
        <img src={entry.image} alt="" className="h-full w-full object-contain" />
      </button>
    ))}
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
