import { memo, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Shield, Camera, MessageCircle } from 'lucide-react';
import { PICKUP_POINTS } from '../PuntosRetiro/constants';
import { useLockAppScroll } from '../../context/ScrollContext';
import { useIsDesktop } from '../../hooks/useMediaQuery';
import Portal from './Portal';
import BottomSheet from './BottomSheet';
import PickupPointOption from './PickupPointOption';

const OVERLAY_FADE = { duration: 0.25, ease: [0.22, 1, 0.36, 1] };
const MODAL_SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.9 };

const SecurityChip = ({ Icon, label }) => (
  <span className="inline-flex items-center gap-1.5 border border-[#c8f519]/40 bg-[#c8f519]/10 px-2.5 py-1">
    <Icon className="h-3.5 w-3.5 flex-shrink-0 text-[#c8f519]" strokeWidth={2.5} />
    <span className="font-landing text-[10px] font-black uppercase tracking-[0.08em] text-[#f6f6f6] whitespace-nowrap">
      {label}
    </span>
  </span>
);

const PickupPointHeader = ({ onClose, subtitle }) => (
  <div className="relative flex-shrink-0 border-b-[3px] border-[#0e0e0e] bg-[#e4e4e4] px-4 pt-3 pb-3 sm:px-6 sm:pt-4 sm:pb-4">
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="hero-square" aria-hidden="true" />
        <span className="font-landing text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
          Paso 01 · Coordiná el retiro
        </span>
      </div>
      <button
        onClick={onClose}
        aria-label="Cerrar puntos de retiro"
        className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#0e0e0e] bg-[#f6f6f6] shadow-[2px_2px_0_0_#0e0e0e] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        <X className="h-4 w-4 text-[#0e0e0e]" strokeWidth={3} />
      </button>
    </div>

    <h3 className="mt-2.5 text-2xl font-black uppercase leading-[0.92] tracking-[-0.03em] text-[#0e0e0e] sm:text-3xl">
      ¿Dónde{' '}
      <span className="inline-block bg-[#c8f519] px-2 shadow-[3px_3px_0_0_#0e0e0e]">retirás</span>?
    </h3>
    <p className="font-landing mt-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0e0e0e]/55">
      <span className="inline-block h-2 w-2 bg-[#0e0e0e]" aria-hidden="true" />
      Solo retiro en Zona Sur · sin local físico
    </p>

    {subtitle && (
      <div className="mt-3 flex items-stretch border-2 border-[#0e0e0e] bg-[#f6f6f6]">
        <span className="w-1.5 shrink-0 bg-[#c8f519]" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-2 px-3 py-1.5">
          <MessageCircle className="h-4 w-4 flex-shrink-0 text-[#0e0e0e]" strokeWidth={2.5} />
          <div className="min-w-0">
            <p className="font-landing text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">
              Consultás por
            </p>
            <p className="text-xs font-black leading-snug text-[#0e0e0e]">{subtitle}</p>
          </div>
        </div>
      </div>
    )}
  </div>
);

const SecurityBand = () => (
  <div className="relative flex-shrink-0 border-b-[3px] border-[#0e0e0e] bg-[#0e0e0e] px-4 py-2.5 sm:px-6">
    <div className="mb-1.5 flex items-center gap-2">
      <Shield className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
      <span className="font-landing text-[10px] font-black uppercase tracking-[0.16em] text-[#c8f519]">
        Todos los puntos incluyen
      </span>
    </div>
    <div className="flex flex-wrap gap-2">
      <SecurityChip Icon={Shield} label="Seguridad policial" />
      <SecurityChip Icon={Camera} label="Cámaras" />
    </div>
  </div>
);

const PickupPointList = ({ onSelectPoint, selectedPoint }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const readOffsets = () => {
      const cards = track.children;
      if (!cards.length) return [];
      const firstOffset = cards[0].offsetLeft;
      const offsets = new Array(cards.length);
      for (let i = 0; i < cards.length; i += 1) offsets[i] = cards[i].offsetLeft - firstOffset;
      return offsets;
    };

    let frame = 0;
    let offsets = readOffsets();
    const update = () => {
      frame = 0;
      if (!offsets.length) return;
      const x = track.scrollLeft;
      let closest = 0;
      let minDistance = Number.POSITIVE_INFINITY;
      for (let i = 0; i < offsets.length; i += 1) {
        const distance = Math.abs(offsets[i] - x);
        if (distance < minDistance) {
          minDistance = distance;
          closest = i;
        }
      }
      setActiveIndex(Math.min(closest, PICKUP_POINTS.length - 1));
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
        offsets = readOffsets();
        schedule();
      });
    const handleScroll = () => {
      // Without ResizeObserver (tests, older browsers) refresh offsets per frame.
      if (!observer) offsets = readOffsets();
      schedule();
    };

    observer?.observe(track);
    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      track.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToPoint = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children;
    const first = cards[0];
    const target = cards[index];
    if (!first || !target) return;
    track.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className="scrollbar-custom relative min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#e4e4e4]">
      <div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-6">
        <span className="font-landing text-[11px] font-black uppercase tracking-[0.16em] text-[#0e0e0e]">
          Elegí tu punto
        </span>
        <span className="border border-[#0e0e0e] bg-[#c8f519] px-2 py-0.5 font-landing text-[10px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]">
          {PICKUP_POINTS.length} puntos
        </span>
      </div>

      <div
        ref={trackRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1 pt-2 lg:grid lg:snap-none lg:grid-cols-2 lg:items-start lg:gap-4 lg:overflow-visible lg:px-6 lg:pb-4 lg:pt-3"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
      >
        {PICKUP_POINTS.map((point, index) => (
          <div
            key={point.id}
            className="flex w-[84vw] max-w-[360px] flex-shrink-0 snap-start lg:w-auto lg:max-w-none"
          >
            <PickupPointOption
              point={point}
              index={index}
              isSelected={selectedPoint?.id === point.id}
              onSelect={onSelectPoint}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 pb-3 pt-0 lg:hidden">
        {PICKUP_POINTS.map((point, index) => (
          <button
            key={point.id}
            type="button"
            onClick={() => scrollToPoint(index)}
            aria-label={`Ir al punto ${index + 1}`}
            className={`h-2 transition-all duration-[350ms] ${
              index === activeIndex
                ? 'w-8 bg-[#0e0e0e]'
                : 'w-2 bg-[#0e0e0e]/25 hover:bg-[#0e0e0e]/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const PickupPointFooter = () => (
  <div className="relative flex-shrink-0 border-t-[3px] border-[#0e0e0e] bg-[#f6f6f6] px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-4">
    <div className="flex items-center justify-center gap-2">
      <svg className="h-4 w-4 flex-shrink-0 text-[#16a34a]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
      <p className="font-landing text-center text-[10px] font-bold uppercase tracking-[0.04em] text-[#0e0e0e]/60">
        Al elegir un punto te abrimos WhatsApp con el mensaje listo
      </p>
    </div>
  </div>
);

const PickupPointModal = memo(({ isOpen, onClose, onSelectPoint, selectedPoint, subtitle }) => {
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();

  useLockAppScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  const content = (
    <>
      <PickupPointHeader onClose={onClose} subtitle={subtitle} />
      <SecurityBand />
      <PickupPointList onSelectPoint={onSelectPoint} selectedPoint={selectedPoint} />
    </>
  );

  return (
    <>
      {!isDesktop && (
        <BottomSheet
          isOpen={isOpen}
          onClose={onClose}
          label="Puntos de retiro"
          panelClassName="bg-[#e4e4e4]"
          maxHeightClassName="max-h-[96dvh]"
          contentClassName="overflow-hidden"
        >
          <div className="flex h-full min-h-0 flex-col">{content}</div>
        </BottomSheet>
      )}

      {isDesktop && (
        <Portal>
          <AnimatePresence>
            {isOpen && (
              <div key="pickup-modal" className="fixed inset-0 z-[99999] overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-black/60"
                  onClick={onClose}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : OVERLAY_FADE}
                />

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Puntos de retiro"
                    className="pointer-events-auto relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden border-[3px] border-[#0e0e0e] bg-[#e4e4e4] shadow-[10px_10px_0_0_#0e0e0e]"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 10 }}
                    transition={reduceMotion ? { duration: 0 } : MODAL_SPRING}
                  >
                    {content}
                    <PickupPointFooter />
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </Portal>
      )}
    </>
  );
});

PickupPointModal.displayName = 'PickupPointModal';

export default PickupPointModal;
