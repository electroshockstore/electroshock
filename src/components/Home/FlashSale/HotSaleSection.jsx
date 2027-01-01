import { useState } from 'react';
import PropTypes from 'prop-types';
import TickerBanner from './TickerBanner';
import SaleCountdown from './SaleCountdown';
import FlashSaleBrand from './FlashSaleBrand';
import { buildFlashShowcaseItems } from './flashShowcaseItems';
import TextMotion from '../../ui/TextMotion';
import TechBarcode from '../DesktopLanding/TechBarcode';
import BrandFist from '../BrandFist';
import './hotSaleSection.css';

const formatPct = (value) => `${String(value).replace('.', ',')}%`;

const buildStats = (product, item) => {
  if (!product) return [];
  const percent =
    product.fixedDiscount != null
      ? Math.round((product.fixedDiscount / product.price) * 100)
      : product.discountPercentage;

  return [
    product.brand && ['Marca', product.brand],
    percent > 0 && ['Descuento', `${formatPct(percent)} OFF`],
    item.stockLabel && ['Stock', item.stockLabel],
  ].filter(Boolean);
};

const HotSaleSection = ({ targetMs, durationMs, products = [] }) => {
  const [expiredTarget, setExpiredTarget] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (expiredTarget === targetMs || targetMs <= Date.now() || products.length === 0) return null;

  const items = buildFlashShowcaseItems(products);
  if (items.length === 0) return null;

  const active = Math.min(activeIndex, items.length - 1);
  const item = items[active];
  const product = products[active];
  const brand = item.name.trim().split(/\s+/)[0].toUpperCase();
  const stats = buildStats(product, item);
  const productCode = `ES-${String(item.id).padStart(4, '0')}`;

  return (
    <section
      className="hot-sale-section relative flex min-h-[calc(100svh-60px)] w-full flex-col overflow-hidden bg-[#eef0f1] bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eef0f1_55%,#dde0e3_100%)]"
      data-solid-section
    >
      <div className="relative z-30 shrink-0 sm:px-[clamp(16px,3vw,40px)]">
        <TickerBanner />
      </div>

      <div className="relative min-h-[44dvh] flex-1 overflow-hidden">
        <span aria-hidden="true" className="hero-scan pointer-events-none absolute inset-0 z-0" />
        <span aria-hidden="true" className="es-brand-pattern hot-sale-pattern" />

        <div className="hot-sale-brand pointer-events-none absolute inset-x-0 -top-[20vw] h-[103.5vw] sm:inset-0 sm:h-auto">
          <FlashSaleBrand key={brand} brand={brand} className="flash-brand-motion pointer-events-none absolute left-0 top-0 h-full w-full select-none sm:left-1/2 sm:top-[1%] sm:h-[38%] sm:w-[97%] sm:-translate-x-1/2" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[10%] top-[10%] h-[80%] w-[90%] bg-[radial-gradient(closest-side,rgba(200,245,25,0.36),transparent)]"
        />

        <h2 className="hot-sale-heading absolute bottom-[66px] left-4 z-20 flex flex-col items-start sm:bottom-auto sm:top-[50%]">
          <span className="hot-sale-title-row">
            <BrandFist className="hot-sale-title-mark" />
            <span className="hot-sale-title">
              <TextMotion when="view">Ofertas</TextMotion>
            </span>
          </span>
          <span className="hot-sale-title-accent mt-1.5 inline-block">
            <TextMotion when="view" delay={70}>relámpago</TextMotion>
          </span>
        </h2>

        <div className="hot-sale-product drop-shadow-[0_24px_24px_rgba(0,0,0,0.28)] pointer-events-none absolute bottom-[56px] left-[46%] right-0 top-[12%] z-10 sm:bottom-[60px] sm:left-[50%] sm:top-[14%]">
          {items.map((entry, index) => (
            <img
              key={entry.id}
              src={entry.image}
              alt={index === active ? entry.name : ''}
              aria-hidden={index !== active}
              draggable={false}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-contain motion-flash-crossfade ${
                index === active ? 'is-active' : 'pointer-events-none'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-4 -mt-12 shrink-0">
        <SaleCountdown targetMs={targetMs} durationMs={durationMs} onExpired={setExpiredTarget} size="sm" fluid hideLabels />
      </div>

      <div className="relative z-20 mx-3 mb-3 mt-3 shrink-0 px-1 pb-2">
        <div className="mb-2 flex items-center gap-2">
          <span className="landing-pixel bg-[#0e0e0e] px-2 py-1 text-[9px] leading-none text-[#c8f519]">
            Ref {productCode}
          </span>
          <span className="font-landing whitespace-nowrap text-[9px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
            Oferta relámpago
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
          <TechBarcode className="h-3 w-9" />
        </div>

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
              <img src={entry.image} alt="" loading="lazy" className="h-full w-full object-contain" />
              <span
                aria-hidden="true"
                className="landing-pixel absolute left-1 top-1 bg-[#0e0e0e] px-1 py-0.5 text-[8px] leading-none text-[#c8f519]"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {index === active && (
                <span aria-hidden="true" className="absolute inset-x-1.5 bottom-1 h-[3px] bg-[#0e0e0e]" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 min-w-0 flex-1 text-[17px] font-black leading-tight text-black">
            {item.name}
          </h3>
          <div className="shrink-0 text-right">
            <span className="block font-landing text-[9px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
              Precio oferta
            </span>
            <span className="mt-1 block text-[32px] font-extrabold leading-none tracking-tight text-black">
              {item.priceCurrent}
            </span>
            {item.priceOriginal && (
              <del className="mt-1 block text-[13px] font-semibold text-red-600">
                {item.priceOriginal}
              </del>
            )}
          </div>
        </div>

        {stats.length > 0 && (
          <dl className="mt-3 flex border-y border-[#0e0e0e] py-2">
            {stats.map(([label, value], index) => (
              <div key={label} className="min-w-0 flex-1 border-l border-black/10 px-2.5 first:border-l-0 first:pl-0">
                <dt className="flex items-center gap-1 font-landing text-[9px] font-black uppercase leading-none tracking-[0.12em] text-[#0e0e0e]/60">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#c8f519]" />
                  {String(index + 1).padStart(2, '0')} / {label}
                </dt>
                <dd className="mt-1 truncate font-landing text-[12px] font-black uppercase leading-none tracking-[0.02em] text-[#0e0e0e]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-col items-start gap-1">
            {item.savingsLabel && (
              <span className="font-landing inline-flex items-center gap-1.5 border-2 border-[#0e0e0e] bg-[#c8f519] px-2.5 py-1 text-[12px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e]">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#0e0e0e]" />
                {item.savingsLabel}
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
      fixedDiscount: PropTypes.number,
      subtitle: PropTypes.string,
      images: PropTypes.arrayOf(PropTypes.string),
      stock: PropTypes.number,
    })
  ),
};

export default HotSaleSection;
