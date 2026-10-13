import PropTypes from 'prop-types';
import { useCountdown } from '../../../hooks/useCountdown';
import HeroSection from './HeroSection';
import TickerBanner from './TickerBanner';
import ProductsGrid from './ProductsGrid';



const HotSaleSection = ({ targetMs, products = [] }) => {
  const timeLeft = useCountdown(targetMs);

  if (timeLeft.expired || products.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden">
      {/* Trama de puntos tenue (lenguaje claro del landing) */}
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Filete lima superior */}
      <div className="relative z-10 h-[3px] w-full bg-[#c8f519]" />

      <div className="relative z-10">
        <HeroSection timeLeft={timeLeft} />
        <TickerBanner />
        <ProductsGrid products={products} />
      </div>
    </section>
  );
};

HotSaleSection.propTypes = {
  targetMs: PropTypes.number.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      discountPercentage: PropTypes.number,
      subtitle: PropTypes.string,
      images: PropTypes.arrayOf(PropTypes.string),
      stock: PropTypes.number,
    })
  ),
};

export default HotSaleSection;
