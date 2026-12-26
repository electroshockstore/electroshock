import { useState } from 'react';
import PropTypes from 'prop-types';
import { useCountdown } from '../../../../hooks/useCountdown';
import { TickerBanner } from '../../FlashSale';
import { buildFlashShowcaseItems } from '../../FlashSale/flashShowcaseItems';
import OfferHeading from './OfferHeading';
import ProductStage from './ProductStage';
import ProductThumbs from './ProductThumbs';
import ProductInfo from './ProductInfo';

const TICKER_ITEMS = [
  'OFERTAS RELÁMPAGO',
  'STOCK LIMITADO',
  'PRECIOS IRREPETIBLES',
];

/**
 * Seccion de ofertas relampago (desktop): hero a pantalla completa con
 * ticker superior, producto gigante sobre nube con destellos, titulo +
 * countdown y miniaturas abajo-izquierda, ficha rapida abajo-derecha.
 * Orquesta estado (countdown + producto activo) y compone las piezas.
 */
const FlashSaleSection = ({ targetMs, durationMs, products = [] }) => {
  const timeLeft = useCountdown(targetMs, durationMs);
  const [activeIndex, setActiveIndex] = useState(0);

  if (timeLeft.expired || products.length === 0) return null;

  const items = buildFlashShowcaseItems(products);
  const active = Math.min(activeIndex, items.length - 1);
  const item = items[active];
  const product = products[active];

  return (
    <section
      className="relative flex w-full min-w-0 max-w-full flex-col overflow-hidden bg-[#eef0f1] [--header-h:72px] lg:h-[calc(100dvh-var(--header-h))] lg:[--header-h:112px]"
      data-solid-section
    >
      <div className="relative z-30 mx-4 shrink-0 lg:mx-[72px]">
        <TickerBanner items={TICKER_ITEMS} />
      </div>

      <div className="relative flex flex-col bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eef0f1_55%,#dde0e3_100%)] lg:block lg:min-h-0 lg:flex-1">
        <ProductStage item={item} brand={item.ghost || 'OFERTA'} />

        <div className="relative z-20 px-4 pt-4 lg:absolute lg:bottom-0 lg:left-[88px] lg:w-[clamp(300px,24vw,380px)] lg:px-0 lg:pb-24 lg:pt-0">
          <OfferHeading timeLeft={timeLeft} />
          <ProductThumbs items={items} activeIndex={active} onSelect={setActiveIndex} />
        </div>

        <div className="relative z-20 px-4 pb-24 pt-4 lg:absolute lg:bottom-0 lg:right-[96px] lg:w-[min(30%,460px)] lg:min-w-[340px] lg:px-0 lg:pb-[clamp(16px,3vh,40px)] lg:pt-0">
          <ProductInfo item={item} product={product} />
        </div>
      </div>
    </section>
  );
};

FlashSaleSection.propTypes = {
  targetMs: PropTypes.number.isRequired,
  durationMs: PropTypes.number,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      discountPercentage: PropTypes.number.isRequired,
      subtitle: PropTypes.string,
      images: PropTypes.arrayOf(PropTypes.string),
      stock: PropTypes.number,
    }),
  ),
  onNavigate: PropTypes.func,
};

export default FlashSaleSection;
