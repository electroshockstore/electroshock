import { memo, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MapPin, X, Calendar, Clock, Shield, Camera, ChevronRight, MessageCircle, Zap } from 'lucide-react';
import { PICKUP_POINTS } from '../PuntosRetiro/constants';
import { useLockAppScroll } from '../../context/ScrollContext';
import { useIsDesktop } from '../../hooks/useMediaQuery';
import Portal from './Portal';
import BottomSheet from './BottomSheet';

/**
 * Modal de selección de punto de retiro (lenguaje claro brutalista).
 * Mobile: bottom sheet nativo. Desktop: modal centrado.
 *
 * Jerarquía por bandas con delimitadores tinta:
 *   01 · Encabezado (eyebrow + título + contexto del producto)
 *   02 · Banda tinta "todos los puntos incluyen"
 *   03 · Lista (header de sección + cards)
 *   04 · Footer (aviso WhatsApp)
 */

const OVERLAY_FADE = { duration: 0.25, ease: [0.22, 1, 0.36, 1] };
const MODAL_SPRING = { type: 'spring', stiffness: 380, damping: 32, mass: 0.9 };

const SecurityChip = ({ Icon, label }) => (
  <span className="inline-flex items-center gap-1.5 border border-[#c8f519]/40 bg-[#c8f519]/10 px-2.5 py-1">
    <Icon className="h-3.5 w-3.5 flex-shrink-0 text-[#c8f519]" strokeWidth={2.5} />
    <span className="landing-mono text-[10px] font-black uppercase tracking-[0.08em] text-[#f6f6f6] whitespace-nowrap">
      {label}
    </span>
  </span>
);

const PickupPointHeader = ({ onClose, subtitle }) => (
  <div className="relative flex-shrink-0 border-b-[3px] border-[#0e0e0e] bg-[#e4e4e4] px-4 pt-4 pb-4 sm:px-6 sm:pt-5">
    {/* Eyebrow + cerrar */}
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="hero-square" aria-hidden="true" />
        <span className="landing-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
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

    {/* Título */}
    <h3 className="mt-3 text-2xl font-black uppercase leading-[0.92] tracking-[-0.03em] text-[#0e0e0e] sm:text-3xl">
      ¿Dónde{' '}
      <span className="inline-block bg-[#c8f519] px-2 shadow-[3px_3px_0_0_#0e0e0e]">retirás</span>?
    </h3>
    <p className="landing-mono mt-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0e0e0e]/55">
      <span className="inline-block h-2 w-2 bg-[#0e0e0e]" aria-hidden="true" />
      Solo retiro en Zona Sur · sin local físico
    </p>

    {/* Contexto del producto */}
    {subtitle && (
      <div className="mt-4 flex items-stretch border-2 border-[#0e0e0e] bg-[#f6f6f6]">
        <span className="w-1.5 shrink-0 bg-[#c8f519]" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-2 px-3 py-2">
          <MessageCircle className="h-4 w-4 flex-shrink-0 text-[#0e0e0e]" strokeWidth={2.5} />
          <div className="min-w-0">
            <p className="landing-mono text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">
              Consultás por
            </p>
            <p className="truncate text-xs font-black text-[#0e0e0e]">{subtitle}</p>
          </div>
        </div>
      </div>
    )}
  </div>
);

const SecurityBand = () => (
  <div className="relative flex-shrink-0 border-b-[3px] border-[#0e0e0e] bg-[#0e0e0e] px-4 py-3 sm:px-6">
    <div className="mb-2 flex items-center gap-2">
      <Shield className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
      <span className="landing-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#c8f519]">
        Todos los puntos incluyen
      </span>
    </div>
    <div className="flex flex-wrap gap-2">
      <SecurityChip Icon={Shield} label="Seguridad policial" />
      <SecurityChip Icon={Camera} label="Cámaras" />
      <SecurityChip Icon={Zap} label="Revisás y pagás" />
    </div>
  </div>
);

const PickupPointList = ({ onSelectPoint, selectedPoint }) => (
  <div className="scrollbar-custom relative min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#e4e4e4]">
    {/* Header de sección */}
    <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-6">
      <span className="landing-mono text-[11px] font-black uppercase tracking-[0.16em] text-[#0e0e0e]">
        Elegí tu punto
      </span>
      <span className="border border-[#0e0e0e] bg-[#c8f519] landing-mono text-[10px] font-black uppercase tracking-[0.08em] px-2 py-0.5 text-[#0e0e0e]">
        {PICKUP_POINTS.length} puntos
      </span>
    </div>

    <div className="space-y-3.5 p-4 sm:space-y-4 sm:p-6">
      {PICKUP_POINTS.map((point, index) => {
        const isSelected = selectedPoint?.id === point.id;

        return (
          <motion.button
            key={point.id}
            onClick={() => onSelectPoint(point)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.06, 0.24), duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.99 }}
            className={`relative flex w-full flex-col overflow-hidden border-[3px] border-[#0e0e0e] text-left transition-all duration-200 ${
              isSelected
                ? 'translate-x-[3px] translate-y-[3px] bg-white shadow-[3px_3px_0_0_#c8f519]'
                : 'bg-[#f6f6f6] shadow-[6px_6px_0_0_#0e0e0e] hover:bg-white'
            }`}
          >
            {/* Barra lima cuando está seleccionado */}
            {isSelected && <span className="absolute inset-y-0 left-0 w-1.5 bg-[#c8f519]" aria-hidden="true" />}

            <div className="flex gap-3 p-3 sm:gap-4 sm:p-4">
              {/* Imagen + número */}
              <div className="relative flex-shrink-0">
                <div className="h-16 w-16 overflow-hidden border-2 border-[#0e0e0e] sm:h-20 sm:w-20">
                  <img
                    src={point.image}
                    alt={point.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center border-2 border-[#0e0e0e] bg-[#c8f519] text-[11px] font-black text-[#0e0e0e] sm:h-7 sm:w-7 sm:text-xs">
                  {point.id}
                </div>
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-start gap-2">
                  <h4 className="min-w-0 flex-1 font-black uppercase leading-[0.95] tracking-tight text-[#0e0e0e] text-base sm:text-lg">
                    {point.name}
                  </h4>
                  {isSelected && (
                    <motion.span
                      key={`selected-${point.id}`}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                      className="flex-shrink-0 whitespace-nowrap border border-[#0e0e0e] bg-[#0e0e0e] px-1.5 py-0.5 landing-mono text-[9px] font-black uppercase text-[#c8f519] sm:text-[10px]"
                    >
                      ✓ Elegido
                    </motion.span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#0e0e0e]/60 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0 sm:h-4 sm:w-4" strokeWidth={2.5} />
                  <span className="line-clamp-1">{point.address}</span>
                </div>

                {/* Horarios */}
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 border border-[#0e0e0e]/25 bg-white px-2 py-1.5">
                    <Calendar className="h-3.5 w-3.5 flex-shrink-0 text-[#0e0e0e] sm:h-4 sm:w-4" strokeWidth={2.5} />
                    <div className="min-w-0 flex-1">
                      <p className="landing-mono text-[9px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]/50 sm:text-[10px]">
                        Días
                      </p>
                      <p className="text-xs font-black leading-tight text-[#0e0e0e] sm:text-sm">
                        <span className="sm:hidden">
                          {point.days === 'Lunes a Viernes' ? 'Lun a Vie' : point.days === 'Todos los días' ? 'Todos' : point.days}
                        </span>
                        <span className="hidden sm:inline">{point.days}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border border-[#0e0e0e]/25 bg-white px-2 py-1.5">
                    <Clock className="h-3.5 w-3.5 flex-shrink-0 text-[#0e0e0e] sm:h-4 sm:w-4" strokeWidth={2.5} />
                    <div className="min-w-0 flex-1">
                      <p className="landing-mono text-[9px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]/50 sm:text-[10px]">
                        Horario
                      </p>
                      <p className="text-xs font-black leading-tight text-[#0e0e0e] sm:text-sm">{point.schedule}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Affordance clara */}
            <div
              className={`flex items-center justify-between gap-2 border-t-[3px] border-[#0e0e0e] px-3 py-2 sm:px-4 ${
                isSelected ? 'bg-[#c8f519]' : 'bg-[#0e0e0e]'
              }`}
            >
              <span
                className={`landing-mono text-[10px] font-black uppercase tracking-[0.14em] sm:text-[11px] ${
                  isSelected ? 'text-[#0e0e0e]' : 'text-[#f6f6f6]'
                }`}
              >
                {isSelected ? 'Punto seleccionado' : 'Elegir este punto'}
              </span>
              <ChevronRight
                className={`h-4 w-4 ${isSelected ? 'text-[#0e0e0e]' : 'text-[#c8f519]'}`}
                strokeWidth={3}
              />
            </div>
          </motion.button>
        );
      })}
    </div>
  </div>
);

const PickupPointFooter = () => (
  <div className="relative flex-shrink-0 border-t-[3px] border-[#0e0e0e] bg-[#f6f6f6] px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-4">
    <div className="flex items-center justify-center gap-2">
      <svg className="h-4 w-4 flex-shrink-0 text-[#16a34a]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
      <p className="landing-mono text-center text-[10px] font-bold uppercase tracking-[0.04em] text-[#0e0e0e]/60">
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
      <PickupPointFooter />
    </>
  );

  return (
    <>
      {/* Mobile: bottom sheet nativo */}
      {!isDesktop && (
        <BottomSheet
          isOpen={isOpen}
          onClose={onClose}
          label="Puntos de retiro"
          panelClassName="bg-[#e4e4e4]"
          contentClassName="overflow-hidden"
        >
          <div className="flex h-full min-h-0 flex-col">{content}</div>
        </BottomSheet>
      )}

      {/* Desktop: modal centrado */}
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
                    className="pointer-events-auto relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border-[3px] border-[#0e0e0e] bg-[#e4e4e4] shadow-[10px_10px_0_0_#0e0e0e]"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 10 }}
                    transition={reduceMotion ? { duration: 0 } : MODAL_SPRING}
                  >
                    {content}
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
