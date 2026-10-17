import PropTypes from 'prop-types';
import { Zap } from 'lucide-react';
import FlashSaleProduct from './FlashSaleProduct';

const toPrices = (product) => {
  const originalPrice = product.price;
  const discountedPrice = Math.round(originalPrice * (1 - product.discountPercentage / 100));
  const savings = originalPrice - discountedPrice;
  const isLowStock = product.stock != null && product.stock <= 5;
  return { originalPrice, discountedPrice, savings, isLowStock };
};

/**
 * ProductsGrid — grilla de productos del Flash Sale mobile.
 * Arquitectura original: header (N productos + % off) y grilla
 * mobile de 2 cards verticales + 1 horizontal. Skin claro brutalista.
 */
const ProductsGrid = ({ products = [] }) => {
  const avgDiscount = products.length > 0
    ? Math.round(products.reduce((sum, p) => sum + p.discountPercentage, 0) / products.length)
    : 0;

  return (
    <div className="relative px-3 py-4 pb-8 sm:px-6 sm:py-8">
      {/* Side labels - Solo desktop */}
      <span className="hidden lg:block absolute left-2.5 top-1/2 -translate-y-1/2 font-landing text-[8px] font-medium tracking-[0.22em] uppercase text-[#0e0e0e]/40 [writing-mode:vertical-rl] rotate-180 pointer-events-none">
        Ofertas que vuelan
      </span>
      <span className="hidden lg:block absolute right-2.5 top-1/2 -translate-y-1/2 font-landing text-[8px] font-medium tracking-[0.22em] uppercase text-[#0e0e0e]/40 [writing-mode:vertical-rl] pointer-events-none">
        No te las pierdas
      </span>

      {/* Products header */}
      <div className="mb-4 flex flex-row items-center justify-between gap-3 border-b border-[#9e9e9e] pb-3 sm:mb-5 sm:gap-4 sm:pb-4">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 shrink-0 text-[#0e0e0e]" strokeWidth={2.5} fill="currentColor" />
          <span className="font-landing text-[10px] font-black uppercase tracking-[0.1em] text-[#0e0e0e] sm:text-xs">
            {Math.min(products.length, 3)} Producto{products.length !== 1 ? 's' : ''} con descuento
          </span>
        </div>
        <span className="shrink-0 border border-[#0e0e0e] bg-[#c8f519] font-landing text-[9px] font-black uppercase tracking-[0.1em] text-[#0e0e0e] px-2.5 py-1 whitespace-nowrap">
          Hasta {avgDiscount}% Off
        </span>
      </div>

      {/* Grilla: Mobile 2 verticales + 1 horizontal | Tablet 2 col | Desktop 3 col */}
      <div className="mb-5">
        {/* Mobile layout */}
        <div className="sm:hidden">
          <div className="mb-2.5 grid grid-cols-2 gap-2.5">
            {products.slice(0, 2).map((product, index) => (
              <FlashSaleProduct
                key={product.id}
                product={product}
                index={index}
                discountPercentage={product.discountPercentage}
                {...toPrices(product)}
              />
            ))}
          </div>

          {/* Tercera card horizontal */}
          {products[2] && (
            <FlashSaleProduct
              product={products[2]}
              index={2}
              discountPercentage={products[2].discountPercentage}
              {...toPrices(products[2])}
              horizontal
            />
          )}
        </div>

        {/* Desktop/tablet layout */}
        <div className="hidden sm:grid sm:grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
          {products.slice(0, 3).map((product, index) => (
            <FlashSaleProduct
              key={product.id}
              product={product}
              index={index}
              discountPercentage={product.discountPercentage}
              {...toPrices(product)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

ProductsGrid.propTypes = {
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
  ).isRequired,
};

export default ProductsGrid;
