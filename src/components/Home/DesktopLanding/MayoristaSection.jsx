import PropTypes from 'prop-types';
import { AlertTriangle, CheckCircle, Package } from 'lucide-react';
import { TickerBanner } from '../FlashSale';
import MotionReveal from '../../ui/MotionReveal';
import { formatPrice } from '../../../utils/formatPrice';
import { useMayoristaProducts } from '../../../hooks/useMayoristaProducts';
import { getPackPricing } from '../../../utils/packPricing';
import FlashSaleCard from './FlashSaleCard';
import FlashSaleProduct from '../FlashSale/FlashSaleProduct';

const DIGIT_FONT = "'Orbitron', 'Chakra Petch', ui-sans-serif, system-ui, sans-serif";

const TICKER_ITEMS = [
  'VENTA MAYORISTA',
  'PACK X3',
  'PRECIOS POR CANTIDAD',
];

const TRUST = [
  { icon: AlertTriangle, text: 'NO PEDIMOS DINERO PREVIO' },
  { icon: CheckCircle, text: 'REVISÁS Y PAGÁS AL MOMENTO' },
];

const PackSummary = ({ packSize, discountAmount }) => (
  <div className="flex items-stretch justify-between gap-3 border border-[#0e0e0e] bg-[#f6f6f6] px-3 py-2.5 lg:flex-col lg:items-end lg:justify-start lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0">
    {/* Etiqueta + ícono */}
    <div className="flex items-center gap-2">
      <Package
        className="h-5 w-5 shrink-0 text-[#0e0e0e] lg:h-6 lg:w-6"
        strokeWidth={2.25}
        aria-hidden="true"
      />

      <span className="font-landing text-[9px] font-black uppercase leading-tight tracking-[0.08em] text-[#0e0e0e] lg:text-[12px] lg:tracking-[0.28em]">
        Compra por cantidad
      </span>
    </div>

    {/* Pack + descuento por unidad */}
    <div className="flex items-center gap-2.5 lg:items-end lg:gap-3">
      <div className="flash-timer-tile flex h-[54px] w-[54px] shrink-0 items-center justify-center lg:h-[76px] lg:w-[76px]">
        <span
          className="relative z-10 font-black leading-none text-white text-[24px] lg:text-[34px]"
          style={{
            fontFamily: DIGIT_FONT,
            textShadow: '0 0 12px rgba(200,245,25,0.45)',
          }}
        >
          x{packSize}
        </span>
      </div>

      <div className="flex flex-col items-start gap-1 lg:items-end lg:pb-1">
        <span className="whitespace-nowrap font-landing text-[9px] font-black uppercase tracking-[0.16em] text-[#0e0e0e] lg:text-[11px] lg:tracking-[0.18em]">
          Unidades iguales
        </span>

        <span className="whitespace-nowrap border border-[#0e0e0e] bg-[#c8f519] px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.06em] text-[#0e0e0e] lg:text-[11px]">
          -{formatPrice(discountAmount)} c/u
        </span>
      </div>
    </div>
  </div>
);

PackSummary.propTypes = {
  packSize: PropTypes.number.isRequired,
  discountAmount: PropTypes.number.isRequired,
};

/**
 * PackProduct — card de pack con el mismo componente visual que Ofertas
 * Relámpago (FlashSaleProduct), alimentado con los totales del pack y el
 * descuento fijo por unidad.
 */
const PackProduct = ({ product, index, packSize, horizontal = false }) => {
  const { unitDiscounted, originalPrice, discountedPrice, savings } =
    getPackPricing({
      price: product.price,
      fixedDiscount: product.fixedDiscount,
      packSize,
    });

  const compactPrice = (value) => formatPrice(value).replace(/\s+/g, '');

  return (
    <FlashSaleProduct
      product={product}
      index={index}
      discountPercentage={0}
      originalPrice={originalPrice}
      discountedPrice={discountedPrice}
      savings={savings}
      isLowStock={false}
      horizontal={horizontal}
      packSize={packSize}
      fixedDiscount={product.fixedDiscount}
      unitPriceLabel={`${compactPrice(unitDiscounted)} c/u`}
    />
  );
};

PackProduct.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    fixedDiscount: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  packSize: PropTypes.number.isRequired,
  horizontal: PropTypes.bool,
};

const chunk = (items, size) => {
  const groups = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
};

/**
 * MayoristaSection — venta por cantidad para el landing.
 *
 * Replica la estructura de Ofertas relámpago (ticker lima, encabezado con
 * grilla vertical, trust badges y grilla de cards) pero cada card vende un
 * pack de 3 unidades iguales con $5.000 de descuento por unidad.
 */
const MayoristaSection = () => {
  const { products, config } = useMayoristaProducts();

  if (!config.enabled || products.length === 0) return null;

  const discountAmount = products[0]?.fixedDiscount ?? 0;

  return (
    <section className="relative">
      <div className="mx-4 lg:mx-[72px]">
        {/* Ticker lima */}
        <TickerBanner items={TICKER_ITEMS} />

        {/* Encabezado + resumen del pack */}
        <div className="relative border-b border-[#9e9e9e]">
          {/* Grilla vertical */}
          <div
            className="pointer-events-none absolute inset-0 z-0 grid grid-cols-4"
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={i > 0 ? 'border-l border-[#9e9e9e]' : ''}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col gap-5 px-4 py-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-8 lg:py-10">
            {/* Título + badges */}
            <div className="flex flex-col gap-4 lg:gap-5">
              <div className="flex items-center gap-3">
                <span className="hero-square" aria-hidden="true" />
                <span className="font-landing bg-[#f6f6f6]/95 px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-[#0e0e0e] backdrop-blur-[2px] lg:px-4 lg:py-1.5 lg:text-[13px]">
                  Mayorista · Pack de {config.packSize} unidades
                </span>
              </div>

              <h2 className="font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#0e0e0e] text-[clamp(2rem,8.5vw,2.9rem)] lg:text-[clamp(2.4rem,5vw,4.75rem)]">
                Venta <span className="flash-title-glow">mayorista</span>
              </h2>

              <div className="grid grid-cols-2 gap-2 border-t border-[#9e9e9e] pt-4 lg:flex lg:flex-wrap lg:items-center lg:gap-6 lg:pt-5">
                {TRUST.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="group/trust flex items-center gap-2 lg:gap-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#9e9e9e] bg-[#f6f6f6] text-[#0e0e0e] transition-colors duration-200 group-hover/trust:bg-[#0e0e0e] group-hover/trust:text-[#c8f519] lg:h-9 lg:w-9">
                      <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={2.25} />
                    </span>
                    <span className="font-landing text-[10px] font-black uppercase leading-[1.25] tracking-[0.06em] text-[#0e0e0e] lg:text-[12px] lg:leading-[1.4] lg:tracking-[0.08em]">
                      {text}
                    </span>
                  </div>
                ))}

                <span className="ml-auto hidden items-center gap-2 border border-[#0e0e0e] bg-[#c8f519] px-3 py-1.5 font-mono text-[12px] font-black uppercase tracking-[0.06em] text-[#0e0e0e] transition-transform duration-200 hover:scale-105 lg:flex">
                  Pack x{config.packSize} · -{formatPrice(discountAmount)} c/u
                </span>
              </div>
            </div>

            {/* Resumen del pack (reemplaza el contador del Flash Sale) */}
            <PackSummary
              packSize={config.packSize}
              discountAmount={discountAmount}
            />
          </div>
        </div>

        {/* Mobile/tablet — misma distribución que Ofertas Relámpago:
            2 cards verticales + 1 horizontal por grupo de 3 */}
        <div className="-mx-4 px-3 py-4 pb-8 sm:mx-0 sm:p-6 lg:hidden">
          {chunk(products, 3).map((group, groupIndex) => (
            <div key={group[0].id} className={groupIndex > 0 ? 'mt-2.5' : ''}>
              <div className="mb-2.5 grid grid-cols-2 gap-2.5">
                {group.slice(0, 2).map((product, index) => (
                  <PackProduct
                    key={product.id}
                    product={product}
                    index={groupIndex * 3 + index}
                    packSize={config.packSize}
                  />
                ))}
              </div>

              {group[2] && (
                <PackProduct
                  product={group[2]}
                  index={groupIndex * 3 + 2}
                  packSize={config.packSize}
                  horizontal
                />
              )}
            </div>
          ))}
        </div>

        {/* Desktop: filas de packs */}
        <div className="hidden p-8 lg:block">
          {chunk(products, 3).map((group, groupIndex) => (
            <div
              key={group[0].id}
              className={`flex items-stretch justify-center ${groupIndex > 0 ? 'mt-6' : ''}`}
            >
              {group.map((product, index) => (
                <MotionReveal
                  key={product.id}
                  animation="slide-up"
                  delay={index * 0.1}
                  className="w-full max-w-[420px] flex-1"
                >
                  <FlashSaleCard
                    product={product}
                    index={groupIndex * 3 + index}
                    packSize={config.packSize}
                    fixedDiscount={product.fixedDiscount}
                  />
                </MotionReveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MayoristaSection;
