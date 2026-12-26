import { useState } from 'react';
import PropTypes from 'prop-types';
import { Zap } from 'lucide-react';
import { useCountdown } from '../../../hooks/useCountdown';
import TickerBanner from './TickerBanner';
import FlashCountdown from './FlashCountdown';
import PedestalBase from '../PedestalBase';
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
          className="pointer-events-none absolute left-1/2 top-[8%] h-[80%] w-[90%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(200,245,25,0.32),transparent)]"
        />

        <PedestalBase className="bottom-0 left-1/2 w-[150%] -translate-x-1/2" />

        <div className="pointer-events-none absolute bottom-[68px] left-1/2 top-[3%] z-10 w-[92%] -translate-x-1/2">
          {items.map((entry, index) => (
            <img
              key={entry.id}
              src={entry.image}
              alt={index === active ? entry.name : ''}
              aria-hidden={index !== active}
              draggable={false}
              className={`absolute inset-0 h-full w-full -rotate-[8deg] object-contain object-bottom drop-shadow-[0_24px_24px_rgba(0,0,0,0.25)] transition-opacity duration-300 ${
                index === active ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-3 -mt-12 shrink-0 rounded-[28px] bg-white px-5 py-3 shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[28px] font-black leading-[1.02] tracking-[-0.02em] text-black">
            Ofertas
            <br />
            relámpago
          </h2>
          <Zap
            aria-hidden="true"
            className="h-12 w-12 shrink-0 text-[#facc15] drop-shadow-[0_4px_10px_rgba(250,204,21,0.45)]"
            fill="currentColor"
            strokeWidth={0}
          />
        </div>
        <div className="mt-2">
          <FlashCountdown timeLeft={timeLeft} size="sm" fluid hideLabels />
        </div>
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

        <div className="mt-2 flex items-center justify-between gap-3">
          <h3 className="line-clamp-2 min-w-0 flex-1 text-[14px] font-bold leading-tight text-black">
            {item.name}
          </h3>
          <div className="shrink-0 text-right">
            <span className="block text-[28px] font-extrabold leading-none tracking-tight text-black">
              {item.priceCurrent}
            </span>
            {item.priceOriginal && (
              <del className="block text-xs font-semibold text-red-600">
                {item.priceOriginal}
              </del>
            )}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-col items-start gap-1">
            {item.savingsLabel && (
              <span className="rounded-full bg-[#d9f99d] px-3 py-1.5 text-[13px] font-bold text-[#166534]">
                {item.savingsLabel}
              </span>
            )}
            {item.stockLabel && (
              <span className="px-3 font-mono text-[10px] font-bold text-black/50">{item.stockLabel}</span>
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
