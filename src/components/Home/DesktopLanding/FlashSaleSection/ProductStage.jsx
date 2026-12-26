import PropTypes from 'prop-types';
import PedestalBase from '../../PedestalBase';


const ProductStage = ({ item, brand }) => {
  const brandWidth = Math.min(88, brand.length * 12);

  return (
    <div className="relative h-[46dvh] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
          className="flash-brand-motion pointer-events-none absolute left-1/2 top-[2%] h-[46%] -translate-x-1/2 select-none lg:h-[54%]"
          key={brand}
        style={{ width: `${brandWidth}%` }}
      >
        <defs>
          <linearGradient id="flashBrandFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a9a9a" />
            <stop offset="100%" stopColor="#d8d8d8" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="199"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#flashBrandFill)"
          fontSize="274"
          fontWeight="900"
          fontFamily="Inter, 'Plus Jakarta Sans', Arial, sans-serif"
        >
          {brand}
        </text>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[5%] h-[85%] w-[60%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(200,245,25,0.28),transparent)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-black/[0.08] to-transparent"
      />

      <PedestalBase className="bottom-[1%] left-1/2 w-[82%] -translate-x-1/2 lg:bottom-0 lg:w-[50%] lg:translate-y-[38%]" />

      <div className="pointer-events-none absolute bottom-[2%] left-1/2 top-[1%] z-10 flex w-[86%] -translate-x-1/2 items-end justify-center pb-[2%] lg:bottom-[7%] lg:w-[40%] lg:pb-0">
        <img
          key={item.id}
          src={item.image}
          alt={item.name}
          draggable={false}
          className="motion-flash-product h-full w-full object-contain drop-shadow-[0_24px_28px_rgba(0,0,0,0.28)]"
        />
      </div>
    </div>
  );
};

ProductStage.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    image: PropTypes.string,
  }).isRequired,
  brand: PropTypes.string.isRequired,
};

export default ProductStage;
