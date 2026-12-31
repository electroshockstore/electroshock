import { useIsDesktop } from '../../../hooks/useMediaQuery';
import { useMayoristaProducts } from '../../../hooks/useMayoristaProducts';
import { getPackPricing } from '../../../utils/packPricing';
import { formatPrice } from '../../../utils/formatPrice';
import { generateSKU, getSlugFromCategory } from '../../../utils/slugify';
import FlashSaleWhatsAppButton from '../FlashSale/FlashSaleWhatsAppButton';
import TickerBanner from '../FlashSale/TickerBanner';
import MotionReveal from '../../ui/MotionReveal';
import MayoristaShowcase from './MayoristaShowcase';

// Las imágenes de presentación corresponden a los productos del pack mayorista.
const PRESENTATION = {
  708: { image: 'RG_kumara_mayorista.webp', label: 'Redragon Kumara K552', model: 'Kumara K552 · Teclado mecánico', scale: 1.35, stageLayout: 'wide' },
  911: { image: 'ezvizpro_mayorista.png', label: 'Cámara Ezviz H6C Pro', model: 'H6C Pro · Cámara Wi-Fi', scale: 1.65, stageLayout: 'upright' },
  704: { image: 'alloy_mayorista.webp', label: 'HyperX Alloy Core RGB', model: 'Alloy Core RGB · Teclado de membrana' },
  500: { image: 'g305_mayorista.png', label: 'Logitech G305', model: 'G305 · Mouse inalámbrico' },
  508: { image: 'v2mini_mayorista.webp', label: 'Razer DeathAdder V2 Mini', model: 'DeathAdder V2 Mini · Mouse' },
  99: { image: 'pylon 750w_mayorista.webp', label: 'XPG Pylon 750W', model: 'Pylon 750W · Fuente 80 Plus Bronze' },
};

const buildItems = (products, packSize) => products.map((product) => {
  const presentation = PRESENTATION[product.id];
  const { originalPrice, discountedPrice, unitDiscounted, savings } = getPackPricing({
    price: product.price,
    fixedDiscount: product.fixedDiscount,
    packSize,
  });

  return {
    id: product.id,
    name: presentation?.label || product.name,
    brand: product.brand || product.name,
    product,
    model: presentation?.model || product.name,
    fullName: product.name,
    image: presentation ? `/images/ofertas_design/${presentation.image}` : product.images?.[0],
    fallbackImage: product.images?.[0],
    scale: presentation?.scale || 1,
    stageLayout: presentation?.stageLayout,
    detailPath: product.category
      ? `/categoria/${getSlugFromCategory(product.category)}/${generateSKU(product.name, product.brand)}`
      : undefined,
    priceCurrent: formatPrice(discountedPrice),
    priceOriginal: savings > 0 ? formatPrice(originalPrice) : undefined,
    savingsLabel: savings > 0 ? `Ahorrás ${formatPrice(savings)}` : undefined,
    unitPrice: formatPrice(unitDiscounted),
    cta: (
      <FlashSaleWhatsAppButton
        product={product}
        discountPercentage={0}
        packSize={packSize}
        fixedDiscount={product.fixedDiscount}
        label={(
          <>
            <span className="mayorista-desktop-label">Consultar pack</span>
            <span className="mayorista-mobile-label">Lo quiero</span>
          </>
        )}
        darkPill
      />
    ),
  };
});

const MayoristaSection = () => {
  const isDesktop = useIsDesktop();
  const { products, config } = useMayoristaProducts();

  if (!config.enabled || products.length === 0) return null;

  return (
    <section className="mayorista-section" data-solid-section data-hide-centerpiece aria-labelledby="mayorista-title">
      <div className="mayorista-banner">
        <TickerBanner items={['VENTA MAYORISTA', `PACK X${config.packSize}`, 'PRECIOS POR CANTIDAD']} />
      </div>
      <MotionReveal
        animation="slide-up"
        duration={0.65}
        disabled={!isDesktop}
        className="mayorista-showcase-reveal flex min-h-0 flex-1 flex-col"
      >
        <MayoristaShowcase
          items={buildItems(products, config.packSize)}
          packSize={config.packSize}
        />
      </MotionReveal>
    </section>
  );
};

export default MayoristaSection;
