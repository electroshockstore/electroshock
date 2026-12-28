import { useState } from 'react';
import PropTypes from 'prop-types';
import TickerBanner from './TickerBanner';
import SaleCountdown from './SaleCountdown';
import FlashSaleBrand from './FlashSaleBrand';
import { buildFlashShowcaseItems } from './flashShowcaseItems';
import TextMotion from '../../ui/TextMotion';
import './hotSaleSection.css';


const HotSaleSection = ({ targetMs, durationMs, products = [] }) => {
  const [expiredTarget, setExpiredTarget] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (expiredTarget === targetMs || targetMs <= Date.now() || products.length === 0) return null;

  const items = buildFlashShowcaseItems(products);
  if (items.length === 0) return null;

  const active = activeIndex < items.length ? activeIndex : 0;
  const item = items[active];
  const brand = item.name.trim().split(/\s+/)[0].toUpperCase();
  const stockText = item.stockLabel
    ?.replace(/^1\s*u\.$/, '1 unidad')
    .replace(/\s*u\.$/, ' unidades');

  return (
    <section className="hot-sale-section relative flex min-h-[calc(100svh-60px)] w-full flex-col overflow-hidden bg-[#eef0f1]" data-solid-section>
      <div className="relative z-30 shrink-0 sm:px-[clamp(16px,3vw,40px)]">
        <TickerBanner />
      </div>

      <div className="relative min-h-[44dvh] flex-1 overflow-hidden">
        <div className="hot-sale-brand pointer-events-none absolute inset-x-0 -top-[20vw] h-[103.5vw] sm:inset-0 sm:h-auto">
          <FlashSaleBrand key={brand} brand={brand} className="flash-brand-motion pointer-events-none absolute left-0 top-0 h-full w-full select-none sm:left-1/2 sm:top-[1%] sm:h-[38%] sm:w-[97%] sm:-translate-x-1/2" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[10%] top-[10%] h-[80%] w-[90%] bg-[radial-gradient(closest-side,rgba(200,245,25,0.36),transparent)]"
        />

        <h2 className="hot-sale-heading absolute bottom-[60px] left-4 z-20 font-black uppercase italic leading-none tracking-[-0.045em] text-black [font-size:clamp(28px,10.5vw,52px)] sm:bottom-auto sm:top-[50%] sm:normal-case sm:[font-size:42px]">
          <span className="block"><TextMotion when="view">Ofertas</TextMotion></span>
          <span className="relative isolate mt-1.5 inline-block px-2 pb-[0.18em] pt-[0.12em] text-[0.72em] text-[#c8f51a] sm:mt-1 sm:px-1.5 sm:pb-[0.14em] sm:pt-[0.04em] sm:text-[1em] sm:text-black">
            <span aria-hidden="true" className="absolute inset-0 -z-10 -skew-x-12 rounded-md bg-black shadow-[5px_5px_0_#c8f51a] sm:-skew-x-6 sm:bg-[#c8f51a] sm:shadow-[0_10px_24px_-10px_rgba(101,163,13,0.7)]" />
            <TextMotion when="view" delay={70}>relámpago</TextMotion>
          </span>
        </h2>

        <div className="hot-sale-product pointer-events-none absolute bottom-[56px] left-[40%] right-0 top-[12%] z-10 sm:bottom-[60px] sm:left-[46%] sm:top-[14%]">
          {items.map((entry, index) => (
            <img
              key={entry.id}
              src={entry.image}
              alt={index === active ? entry.name : ''}
              aria-hidden={index !== active}
              draggable={false}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.28)] motion-flash-crossfade ${
                index === active ? 'is-active' : 'pointer-events-none'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-4 -mt-12 shrink-0">
        <SaleCountdown targetMs={targetMs} durationMs={durationMs} onExpired={setExpiredTarget} size="sm" fluid hideLabels />
      </div>

      <div className="relative z-20 mx-3 mb-3 mt-3 shrink-0 px-1 pb-24">
        <div className="flex gap-2.5 overflow-x-auto p-0.5" role="group" aria-label="Elegir producto">
          {items.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              aria-label={`Destacar ${entry.name}`}
              aria-pressed={index === active}
              onClick={() => setActiveIndex(index)}
              className={`relative h-[clamp(88px,12svh,112px)] min-w-[104px] flex-1 shrink-0 border-2 p-2 transition ${
                index === active
                  ? 'border-[#0e0e0e] bg-[#c8f519] shadow-[3px_3px_0_0_#0e0e0e]'
                  : 'border-[#9e9e9e] bg-[#f6f6f6]'
              }`}
            >
              <img src={entry.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
              <span
                aria-hidden="true"
                className="landing-pixel absolute left-1 top-1 bg-[#0e0e0e] px-1 py-0.5 text-[8px] leading-none text-[#c8f519]"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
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
              <span className="font-landing inline-flex items-center gap-1.5 border-2 border-[#0e0e0e] bg-[#c8f519] px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e]">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#0e0e0e]" />
                {item.savingsLabel}
              </span>
            )}
            {stockText && (
              <span className="px-3 font-landing text-[10px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/60">
                {stockText}
              </span>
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
  durationMs: PropTypes.number,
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
