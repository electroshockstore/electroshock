import PropTypes from 'prop-types';
import { AlertTriangle, CheckCircle, Package } from 'lucide-react';
import { TickerBanner } from '../FlashSale';
import MotionReveal from '../../ui/MotionReveal';
import { formatPrice } from '../../../utils/formatPrice';
import { useMayoristaProducts } from '../../../hooks/useMayoristaProducts';
import FlashSaleCard from './FlashSaleCard';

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
  <div className="flex flex-col items-start gap-4 lg:items-end">
    {/* Etiqueta + ícono */}
    <div className="flex items-center gap-2.5">
      <Package
        className="h-6 w-6 shrink-0 text-[#0e0e0e]"
        strokeWidth={2.25}
        aria-hidden="true"
      />

      <span className="font-landing text-[12px] font-black uppercase tracking-[0.28em] text-[#0e0e0e]">
        Compra por cantidad
      </span>
    </div>

    {/* Pack + descuento por unidad */}
    <div className="flex items-end gap-3">
      <div className="flash-timer-tile flex h-[76px] w-[76px] items-center justify-center">
        <span
          className="relative z-10 font-black leading-none text-white text-[34px]"
          style={{
            fontFamily: DIGIT_FONT,
            textShadow: '0 0 12px rgba(200,245,25,0.45)',
          }}
        >
          x{packSize}
        </span>
      </div>

      <div className="flex flex-col items-start gap-1 pb-1 lg:items-end">
        <span className="font-landing text-[11px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]">
          Unidades iguales
        </span>

        <span className="border border-[#0e0e0e] bg-[#c8f519] px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-[0.06em] text-[#0e0e0e]">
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

          <div className="relative z-10 flex flex-col gap-8 px-4 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-8">
            {/* Título + badges */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="hero-square" aria-hidden="true" />
                <span className="font-landing bg-[#f6f6f6]/95 px-4 py-1.5 text-[13px] font-black uppercase tracking-[0.08em] text-[#0e0e0e] backdrop-blur-[2px]">
                  Mayorista · Pack de {config.packSize} unidades
                </span>
              </div>

              <h2 className="font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#0e0e0e] text-[clamp(2.4rem,5vw,4.75rem)]">
                Venta <span className="flash-title-glow">mayorista</span>
              </h2>

              <div className="flex flex-wrap items-center gap-6 border-t border-[#9e9e9e] pt-5">
                {TRUST.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="group/trust flex items-center gap-2.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#9e9e9e] bg-[#f6f6f6] text-[#0e0e0e] transition-colors duration-200 group-hover/trust:bg-[#0e0e0e] group-hover/trust:text-[#c8f519]">
                      <Icon className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                    <span className="font-landing text-[12px] font-black uppercase leading-[1.4] tracking-[0.08em] text-[#0e0e0e]">
                      {text}
                    </span>
                  </div>
                ))}

                <span className="ml-auto flex items-center gap-2 border border-[#0e0e0e] bg-[#c8f519] px-3 py-1.5 font-mono text-[12px] font-black uppercase tracking-[0.06em] text-[#0e0e0e] transition-transform duration-200 hover:scale-105">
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

        {/* Grilla de packs: apilada en mobile, fila en desktop */}
        <div className="flex flex-col items-center gap-6 p-4 lg:flex-row lg:justify-center lg:gap-0 lg:p-8">
          {products.slice(0, 3).map((product, index) => (
            <MotionReveal
              key={product.id}
              animation="slide-up"
              delay={index * 0.1}
              className="w-full max-w-[420px] flex-1"
            >
              <FlashSaleCard
                product={product}
                index={index}
                packSize={config.packSize}
                fixedDiscount={product.fixedDiscount}
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MayoristaSection;
