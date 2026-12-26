import { useCallback, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import PedestalBase from './PedestalBase';


const pad = (n) => String(n).padStart(2, '0');

const itemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  image: PropTypes.string,
  imageShadow: PropTypes.bool,
  detailPath: PropTypes.string,
  catalogPath: PropTypes.string,
  tabLabel: PropTypes.string,
  subtitle: PropTypes.string,
  priceCurrent: PropTypes.string,
  priceOriginal: PropTypes.string,
  priceNote: PropTypes.string,
  savingsLabel: PropTypes.string,
  stockLabel: PropTypes.string,
  badge: PropTypes.string,
  ghost: PropTypes.string,
  specs: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })),
  cta: PropTypes.node,
});

const useSwipe = (onPrev, onNext) => {
  const touchX = useRef(null);
  return {
    onTouchStart: (e) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      if (touchX.current == null) return;
      const delta = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (delta < -40) onNext();
      else if (delta > 40) onPrev();
    },
  };
};

const ZoomLink = ({ item }) =>
  item.detailPath ? (
    <Link
      to={item.detailPath}
      aria-label={`Ver ${item.name}`}
      className="absolute right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#0e0e0e]/25 bg-white/85 text-[#0e0e0e] backdrop-blur-sm transition-colors hover:border-[#0e0e0e] hover:bg-[#c8f519]"
    >
      <ZoomIn className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
    </Link>
  ) : null;

const NavArrows = ({ onPrev, onNext, className = '' }) => (
  <>
    <button
      type="button"
      onClick={onPrev}
      aria-label="Producto anterior"
      className={`absolute left-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#0e0e0e]/70 transition-colors hover:bg-[#0e0e0e] hover:text-[#c8f519] ${className}`}
    >
      <ChevronLeft className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
    </button>
    <button
      type="button"
      onClick={onNext}
      aria-label="Producto siguiente"
      className={`absolute right-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#0e0e0e]/70 transition-colors hover:bg-[#0e0e0e] hover:text-[#c8f519] ${className}`}
    >
      <ChevronRight className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
    </button>
  </>
);

const GRID_BG = {
  backgroundImage:
    'radial-gradient(circle at 50% 42%, #ffffff 0%, #f7f7f7 58%, #efefef 100%), linear-gradient(rgba(14,14,14,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(14,14,14,0.03) 1px, transparent 1px)',
  backgroundSize: 'auto, 28px 28px, 28px 28px',
};

/* ------------------------------------------------------------------ */
/* Producto unico gigante (spotlight): fantasma de marca + 1 producto  */
/* ------------------------------------------------------------------ */

const SingleProductStage = ({ item }) => (
  <div className="group relative flex h-full w-full items-end justify-center overflow-hidden pb-4 lg:pb-36">
    <span
      key={item.id}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[9%] z-0 select-none whitespace-nowrap bg-gradient-to-b from-[#9a9a9a]/50 to-[#c9c9c9]/10 bg-clip-text text-center font-black uppercase leading-none text-transparent animate-[fadeIn_0.4s_ease_both]"
      style={{ fontSize: 'clamp(4rem, 15vw, 13rem)' }}
    >
      {item.ghost || 'OFERTA'}
    </span>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-black/[0.08] to-transparent"
    />
    <PedestalBase className="bottom-[3%] left-1/2 w-[74%] -translate-x-1/2 lg:w-[46%]" />
    <div
      key={item.id + '-img'}
      className="flex h-full w-full animate-[fadeIn_0.4s_ease_both] items-end justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
    >
      <img
        src={item.image || ''}
        alt={item.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="h-[72%] w-auto max-w-[86%] -rotate-[8deg] object-contain drop-shadow-[0_30px_36px_rgba(14,14,14,0.28)]"
      />
    </div>
  </div>
);

SingleProductStage.propTypes = {
  item: itemShape.isRequired,
};

/* ------------------------------------------------------------------ */
/* Tarjeta clasica (spotlight mobile)                                 */
/* ------------------------------------------------------------------ */

const StageCard = ({ item, index, total, onPrev, onNext, showCta = false }) => {
  const swipe = useSwipe(onPrev, onNext);

  return (
    <div className="relative overflow-hidden rounded-[26px] border-2 border-[#0e0e0e] bg-white shadow-[7px_7px_0_0_#0e0e0e]">
      <div className="relative" style={GRID_BG} {...swipe}>
        <span className="absolute left-5 top-5 z-10 font-mono text-[12px] font-bold tracking-[0.12em] text-[#0e0e0e]/60">
          {pad(index + 1)} / {pad(total)}
        </span>

        {item.badge && (
          <span className="absolute left-5 top-11 z-10 bg-[#0e0e0e] px-2 py-0.5 font-landing text-[11px] font-black tracking-tight text-[#c8f519]">
            {item.badge}
          </span>
        )}

        <ZoomLink item={item} />
        <NavArrows onPrev={onPrev} onNext={onNext} />

        <div className="aspect-[4/3] w-full">
          {item.detailPath ? (
            <Link to={item.detailPath} className="block h-full w-full" aria-label={`Ver ${item.name}`}>
              <img
                key={item.id}
                src={item.image || ''}
                alt={item.name}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className={`h-full w-full animate-[fadeIn_0.35s_ease_both] object-contain p-6 sm:p-8 ${item.imageShadow ? 'drop-shadow-[0_18px_22px_rgba(14,14,14,0.22)]' : ''}`}
              />
            </Link>
          ) : (
            <img
              key={item.id}
              src={item.image || ''}
              alt={item.name}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className={`h-full w-full animate-[fadeIn_0.35s_ease_both] object-contain p-6 sm:p-8 ${item.imageShadow ? 'drop-shadow-[0_18px_22px_rgba(14,14,14,0.22)]' : ''}`}
            />
          )}
        </div>
      </div>

      <div className="flex items-end justify-between gap-4 border-t-2 border-[#0e0e0e] bg-[#f6f6f6] px-5 py-4">
        <div className="min-w-0 flex-1">
        {item.detailPath ? (
          <Link
            to={item.detailPath}
            className="group/name inline-flex max-w-full items-center gap-1.5 font-black text-[clamp(1.05rem,2.2vw,1.5rem)] leading-tight tracking-[-0.01em] text-[#0e0e0e]"
          >
            <span className="truncate">{item.name}</span>
            <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover/name:-translate-y-0.5 group-hover/name:translate-x-0.5" strokeWidth={2.25} aria-hidden="true" />
          </Link>
        ) : (
          <h3 className="truncate font-black text-[clamp(1.05rem,2.2vw,1.5rem)] leading-tight text-[#0e0e0e]">
            {item.name}
          </h3>
        )}

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-black text-[clamp(1rem,1.8vw,1.3rem)] leading-none tracking-[-0.02em] text-[#0e0e0e]">
            {item.priceCurrent}
          </span>
          {item.priceOriginal && (
            <span className="font-landing text-sm font-bold text-red-600 line-through decoration-red-600 decoration-2">
              {item.priceOriginal}
            </span>
          )}
        </div>

        {item.savingsLabel && (
          <p className="mt-1 font-landing text-[11px] font-black uppercase tracking-[0.05em] text-green-700">
            {item.savingsLabel}
          </p>
        )}
        {item.priceNote && (
          <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-[#6f6f6f]">
            {item.priceNote}
          </p>
        )}
        </div>
        {showCta && item.cta && <div className="w-44 shrink-0">{item.cta}</div>}
      </div>
    </div>
  );
};

StageCard.propTypes = {
  item: itemShape.isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  showCta: PropTypes.bool,
};

/* ------------------------------------------------------------------ */
/* Datos rapidos del hero spotlight (abajo a la derecha)               */
/* ------------------------------------------------------------------ */

const SpotlightQuickData = ({ item, headerMeta, titleClassName = 'text-2xl', priceClassName = 'text-4xl' }) => (
  <div className="relative z-20 flex min-w-0 flex-col items-end gap-2 text-right">
    {headerMeta}
    <h3 className={'max-w-[340px] font-bold leading-tight text-[#0e0e0e] ' + titleClassName}>{item.name}</h3>
    <div className="flex flex-wrap items-baseline justify-end gap-x-2.5 gap-y-1">
      <span className={'font-black leading-none tracking-[-0.02em] text-[#0e0e0e] ' + priceClassName}>
        {item.priceCurrent}
      </span>
      {item.priceOriginal && (
        <span className="font-landing text-base font-bold text-red-600 line-through decoration-red-600 decoration-2">
          {item.priceOriginal}
        </span>
      )}
    </div>
    {(item.savingsLabel || item.stockLabel) && (
      <div className="flex flex-wrap items-center justify-end gap-2">
        {item.savingsLabel && (
          <span className="bg-[#0e0e0e] px-2 py-0.5 font-landing text-[11px] font-black tracking-tight text-[#c8f519]">
            {item.savingsLabel}
          </span>
        )}
        {item.stockLabel && (
          <span className="font-mono text-[11px] font-bold text-[#0e0e0e]/60">{item.stockLabel}</span>
        )}
      </div>
    )}
    {item.cta && <div className="mt-1.5">{item.cta}</div>}
  </div>
);

SpotlightQuickData.propTypes = {
  item: itemShape.isRequired,
  headerMeta: PropTypes.node,
  titleClassName: PropTypes.string,
  priceClassName: PropTypes.string,
};

/* Miniaturas del hero: cambian foco/tabs al hacer hover, focus o clic */
const SpotlightThumbs = ({ items, activeIndex, onSelect, className = '', thumbClassName = 'h-16 w-16' }) => (
  <div className={'flex gap-2.5 ' + className} role="group" aria-label="Elegir producto">
    {items.map((item, index) => {
      const isActive = index === activeIndex;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(index)}
          onMouseEnter={() => onSelect(index)}
          onFocus={() => onSelect(index)}
          aria-label={'Destacar ' + item.name}
          aria-pressed={isActive}
          className={
            'flex cursor-pointer items-center justify-center rounded-2xl bg-white/80 p-1.5 backdrop-blur-sm transition-all duration-200 ' +
            thumbClassName +
            ' ' +
            (isActive
              ? 'border-2 border-[#65a30d] shadow-[0_8px_20px_rgba(101,163,13,0.35)]'
              : 'border border-[#0e0e0e]/15 opacity-70 hover:opacity-100')
          }
        >
          <img
            src={item.image || ''}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="max-h-full w-full object-contain"
          />
        </button>
      );
    })}
  </div>
);

SpotlightThumbs.propTypes = {
  items: PropTypes.arrayOf(itemShape).isRequired,
  activeIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
  thumbClassName: PropTypes.string,
};

const ArsenalShowcase = ({
  variant = 'list',
  title,
  eyebrow,
  headerLinkLabel,
  headerMeta,
  items = [],
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = items.length;
  const clampedIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const active = total > 0 ? items[clampedIndex] : null;

  const goTo = useCallback(
    (index) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );
  const goPrev = useCallback(() => goTo(clampedIndex - 1), [goTo, clampedIndex]);
  const goNext = useCallback(() => goTo(clampedIndex + 1), [goTo, clampedIndex]);

  if (!active) return null;

  const headerLinkPath = active.catalogPath || active.detailPath;
  const isSpotlight = variant === 'spotlight';

  return (
    <div className={isSpotlight ? 'flex min-h-0 flex-1 flex-col' : undefined}>
      {/* Encabezado compartido (en spotlight queda sr-only) */}
      <div className={isSpotlight ? 'sr-only' : ''}>
        {eyebrow && (
          <div className="mb-3 flex items-center gap-3">
            <span className="hero-square" aria-hidden="true" />
            <span className="font-landing bg-[#f6f6f6]/95 px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-[#0e0e0e] backdrop-blur-[2px] lg:px-4 lg:py-1.5 lg:text-[13px]">
              {eyebrow}
            </span>
          </div>
        )}

        <div className="flex items-start justify-between gap-4">
          <h2 className="font-black leading-[0.95] tracking-[-0.03em] text-[#0e0e0e] text-[clamp(2.1rem,8.5vw,3.4rem)] lg:text-[clamp(2.6rem,5vw,4.5rem)]">
            {title}
          </h2>

          {headerLinkLabel && headerLinkPath && (
            <Link
              to={headerLinkPath}
              className="group/link mt-2 flex shrink-0 items-center gap-2 border-b-2 border-[#0e0e0e]/70 pb-1 font-landing text-[12px] font-black uppercase tracking-[0.06em] text-[#0e0e0e] transition-colors hover:border-[#65a30d] hover:text-[#3f6212] lg:mt-4 lg:text-[13px]"
            >
              {headerLinkLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          )}
        </div>

        {!isSpotlight && headerMeta && <div className="mt-4">{headerMeta}</div>}
      </div>

      {/* Mobile */}
      <div className={isSpotlight ? 'flex min-h-0 flex-1 flex-col lg:hidden' : 'lg:hidden'}>
        {isSpotlight ? (
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden px-[clamp(16px,3vw,40px)] pt-24">
            <div className="relative min-h-0 flex-1">
              <SingleProductStage item={active} />
            </div>
            <div className="relative flex items-end justify-between gap-4 pb-28">
              <div className="min-w-0">
                <h2 className="text-[26px] font-black leading-[1.02] tracking-[-0.02em] text-[#0e0e0e]">{title}</h2>
                <SpotlightThumbs items={items} activeIndex={clampedIndex} onSelect={goTo} className="mt-3" thumbClassName="h-14 w-14" />
              </div>
              <SpotlightQuickData item={active} headerMeta={headerMeta} titleClassName="text-lg" priceClassName="text-[26px]" />
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <StageCard item={active} index={clampedIndex} total={total} onPrev={goPrev} onNext={goNext} />
            <ThumbRail items={items} activeIndex={clampedIndex} onSelect={goTo} />
            {active.cta && <div className="mt-4">{active.cta}</div>}
          </div>
        )}
      </div>

      {/* Desktop: stage + lista numerada (mayorista) */}
      {!isSpotlight && (
        <div className="mt-8 hidden lg:grid lg:grid-cols-[1.12fr_1fr] lg:items-start lg:gap-12">
          <StageCard
            item={active}
            index={clampedIndex}
            total={total}
            onPrev={goPrev}
            onNext={goNext}
            showCta
          />

          <ol>
            {items.map((item, index) => {
              const isActive = index === clampedIndex;
              return (
                <li key={item.id} className="border-b border-[#0e0e0e]/15 first:border-t">
                  <button
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => goTo(index)}
                    onMouseEnter={() => goTo(index)}
                    onFocus={() => goTo(index)}
                    className="group flex w-full items-center gap-5 py-4 text-left"
                  >
                    <span className="w-6 shrink-0 font-mono text-[11px] font-bold text-[#0e0e0e]/50">
                      {pad(index + 1)}
                    </span>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#0e0e0e]/15 bg-white p-1">
                      <img
                        src={item.image || ''}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="max-h-full w-full object-contain"
                      />
                    </span>
                    <span
                      className={`min-w-0 flex-1 truncate text-[clamp(1.05rem,1.6vw,1.45rem)] font-bold tracking-[-0.01em] transition-all duration-200 group-hover:translate-x-1 ${
                        isActive ? 'text-[#3f6212]' : 'text-[#0e0e0e]'
                      }`}
                    >
                      {item.name}
                    </span>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 transition-all duration-200 ${
                        isActive ? 'translate-x-0 text-[#65a30d] opacity-100' : '-translate-x-2 opacity-0'
                      }`}
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* Desktop: hero 100dvh (relampago) */}
      {isSpotlight && (
        <div className="relative mt-2 hidden min-h-0 flex-1 overflow-hidden px-[clamp(16px,3vw,40px)] lg:block">
          <SingleProductStage item={active} />
          <div className="absolute bottom-28 left-10 z-20">
            <h2 className="max-w-[260px] text-3xl font-black leading-[1.02] tracking-[-0.02em] text-[#0e0e0e]">{title}</h2>
            <SpotlightThumbs items={items} activeIndex={clampedIndex} onSelect={goTo} className="mt-4" />
          </div>
          <div className="absolute bottom-28 right-10">
            <SpotlightQuickData item={active} headerMeta={headerMeta} />
          </div>
        </div>
      )}
    </div>
  );
};

const ThumbRail = ({ items, activeIndex, onSelect }) => (
  <div
    className="-mx-4 mt-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    role="tablist"
    aria-label="Productos"
  >
    {items.map((item, index) => {
      const isActive = index === activeIndex;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onSelect(index)}
          className="w-24 shrink-0 snap-start text-center"
        >
          <span
            className={`flex h-20 items-center justify-center rounded-2xl bg-white p-2 transition-all duration-300 ${
              isActive
                ? 'border-2 border-[#0e0e0e] shadow-[4px_4px_0_0_#c8f519]'
                : 'scale-90 border border-[#0e0e0e]/20 opacity-60'
            }`}
          >
            <img
              src={item.image || ''}
              alt=""
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="max-h-full w-full object-contain"
            />
          </span>
          <span
            className={`mt-1.5 block truncate text-[11px] font-bold leading-tight ${
              isActive ? 'text-[#3f6212] underline decoration-[#c8f519] decoration-2 underline-offset-4' : 'text-[#0e0e0e]'
            }`}
          >
            {item.name}
          </span>
        </button>
      );
    })}
  </div>
);

ThumbRail.propTypes = {
  items: PropTypes.arrayOf(itemShape).isRequired,
  activeIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
};

ArsenalShowcase.propTypes = {
  variant: PropTypes.oneOf(['list', 'spotlight']),
  title: PropTypes.node.isRequired,
  eyebrow: PropTypes.string,
  headerLinkLabel: PropTypes.string,
  headerMeta: PropTypes.node,
  items: PropTypes.arrayOf(itemShape),
};

export default ArsenalShowcase;
