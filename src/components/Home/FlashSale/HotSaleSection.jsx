import { useState } from 'react';
import PropTypes from 'prop-types';
import { useCountdown } from '../../../hooks/useCountdown';
import TickerBanner from './TickerBanner';
import FlashCountdown from './FlashCountdown';
import { buildFlashShowcaseItems } from './flashShowcaseItems';


const HotSaleSection = ({ targetMs, products = [] }) => {
  const timeLeft = useCountdown(targetMs);
  const [activeIndex, setActiveIndex] = useState(0);

  if (timeLeft.expired || products.length === 0) return null;

  const items = buildFlashShowcaseItems(products);
  if (items.length === 0) return null;

  const active = activeIndex < items.length ? activeIndex : 0;
  const item = items[active];
  const brand = item.name.trim().split(/\s+/)[0].toUpperCase();
  const stockText = item.stockLabel
    ?.replace(/^1\s*u\.$/, '1 unidad')
    .replace(/\s*u\.$/, ' unidades');

  return (
    <section className="relative flex h-[calc(100dvh-96px)] min-h-[640px] w-full flex-col overflow-hidden bg-[#eef0f1]" data-solid-section>
      <div className="relative z-30 shrink-0 sm:px-[clamp(16px,3vw,40px)]">
        <TickerBanner />
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-1/2 top-[1%] h-[38%] w-[97%] -translate-x-1/2 select-none"
        >
          <defs>
            <linearGradient id="hotSaleBrandFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9a9a9a" />
              <stop offset="100%" stopColor="#d8d8d8" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="199"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#hotSaleBrandFill)"
            fontSize="274"
            fontWeight="900"
            fontFamily="Inter, 'Plus Jakarta Sans', Arial, sans-serif"
          >
            {brand}
          </text>
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[10%] top-[10%] h-[80%] w-[90%] bg-[radial-gradient(closest-side,rgba(200,245,25,0.36),transparent)]"
        />

        <h2 className="absolute left-4 top-[50%] z-20 font-black italic leading-none tracking-[-0.045em] text-black [font-size:clamp(28px,8vw,42px)]">
          <span className="block">Ofertas</span>
          <span className="relative isolate mt-1 inline-block px-1.5 pb-[0.14em] pt-[0.04em]">
            <span aria-hidden="true" className="absolute inset-0 -z-10 -skew-x-6 rounded-md bg-[#c8f51a] shadow-[0_10px_24px_-10px_rgba(101,163,13,0.7)]" />
            relámpago
          </span>
        </h2>

        <div className="pointer-events-none absolute bottom-[60px] left-[46%] right-1 top-[14%] z-10">
          {items.map((entry, index) => (
            <img
              key={entry.id}
              src={entry.image}
              alt={index === active ? entry.name : ''}
              aria-hidden={index !== active}
              draggable={false}
              className={`absolute inset-0 h-full w-full rotate-[6deg] object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.28)] transition-opacity duration-300 ${
                index === active ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-3 -mt-12 shrink-0 rounded-[24px] bg-white px-4 py-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.25)]">
        <FlashCountdown timeLeft={timeLeft} size="sm" fluid hideLabels />
      </div>

      <div className="relative z-20 mx-3 mb-3 mt-3 shrink-0 px-1">
        <div className="flex gap-2.5 overflow-x-auto p-0.5" role="group" aria-label="Elegir producto">
          {items.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              aria-label={`Destacar ${entry.name}`}
              aria-pressed={index === active}
              onClick={() => setActiveIndex(index)}
              className={`h-[88px] min-w-[104px] flex-1 shrink-0 rounded-2xl border-2 bg-white p-2 transition ${
                index === active ? 'border-[#65a30d] shadow-lg' : 'border-black/10'
              }`}
            >
              <img src={entry.image} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <h3 className="line-clamp-2 min-w-0 flex-1 text-[15px] font-bold leading-snug text-black">
            {item.name}
          </h3>
          <div className="shrink-0 text-right">
            <span className="block text-[28px] font-extrabold leading-none tracking-tight text-black">
              {item.priceCurrent}
            </span>
            {item.priceOriginal && (
              <del className="mt-1 block text-xs font-semibold text-red-600">
                {item.priceOriginal}
              </del>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-col items-start gap-1">
            {item.savingsLabel && (
              <span className="rounded-full bg-[#d9f99d] px-3 py-1.5 text-[13px] font-bold text-[#166534]">
                {item.savingsLabel}
              </span>
            )}
            {stockText && (
              <span className="px-3 text-[12px] font-semibold text-black/55">{stockText}</span>
            )}
          </div>
          <div key={item.id} className="shrink-0">{item.cta}</div>
        </div>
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