import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MapPin, Ban } from 'lucide-react';
import { getAppScroller } from '../../context/ScrollContext';
import HeroBackground from './HeroSection/HeroBackground';
import HeroBadge from './HeroSection/HeroBadge';
import HeroTitleDesktop from './HeroSection/HeroTitleDesktop';
import HeroTitleMobile from './HeroSection/HeroTitleMobile';
import HeroIcon3D from './HeroSection/HeroIcon3D';
import QuestionMarkIcon from './HeroSection/QuestionMarkIcon';
import HeroCTA from './HeroSection/HeroCTA';
import HeroFeatures from './HeroSection/HeroFeatures';

const HERO_STRIP = [
  'Sin local · Solo retiro',
  'Lun a Dom · 9 a 21 h',
  'Revisás y pagás en el momento',
];

const EASE = [0.22, 1, 0.36, 1];

const HeroSection = () => {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE },
  });

  const scrollToContent = () => {
    const el = getAppScroller();
    const top = window.innerHeight * 0.75;
    if (el) {
      el.scrollTo({ top, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-[calc(100svh-13.5rem)] flex-col items-start overflow-hidden px-4 pt-2 pb-4 sm:px-6 sm:items-center lg:min-h-[85vh] lg:items-stretch lg:justify-center lg:px-0 lg:pb-0">
      <HeroBackground />

      {/* Texturas del landing (solo desktop) */}
      <div className="hero-dots pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" />
      <div className="hero-scan pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" />

      {/* Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col lg:px-6">
        {/* Fila de índice (solo desktop) */}
        <div className="mb-5 hidden items-center gap-3 lg:flex" aria-hidden="true">
          <span className="hero-square" />
          <span className="landing-mono text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            01 / Retiros personales
          </span>
          <span className="h-px flex-1 bg-[#0e0e0e]/15" />
          <span className="landing-mono text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            Zona Sur · FV
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-12">

          {/* Text Content */}
          <motion.div {...reveal(0)} className="w-full flex-1 text-left lg:order-1">
            {/* Badges */}
            <HeroBadge
              text="Puntos de retiro disponibles"
              icon={<MapPin strokeWidth={2.5} />}
              showDot
              className="hidden lg:inline-flex"
            />
            <HeroBadge
              text="NO TENEMOS LOCAL FISICO"
              icon={<Ban strokeWidth={2.5} />}
              className="inline-flex lg:hidden"
            />

            {/* Titles */}
            <HeroTitleDesktop />
            <HeroTitleMobile />

            {/* Description */}
            <div className="mb-2 max-w-md lg:mb-6 lg:max-w-xl">
              <p className="text-base font-medium leading-relaxed text-[#0e0e0e] lg:text-lg">
                Elegí el punto más cercano y coordiná el retiro{' '}
                <span className="relative ml-1 inline-block bg-[#c8f519] px-2 py-0.5 font-black text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]">
                  seguro
                </span>
              </p>
            </div>

            {/* CTA + Stats (desktop) */}
            <HeroCTA onSeePoints={scrollToContent} />
          </motion.div>

          {/* Icono "?" 3D (desktop) */}
          <HeroIcon3D />

          {/* Icono "?" (mobile) — el efecto que faltaba */}
          <motion.div
            {...reveal(0.12)}
            className="relative mt-2 h-40 w-32 shrink-0 lg:hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-[12%] rotate-[3deg] border-2 border-[#0e0e0e] bg-[#f6f6f6] shadow-[7px_7px_0_0_#0e0e0e]" />
            <div className="absolute inset-[12%] -rotate-[2deg] border border-[#0e0e0e]/20" />
            <div className="hero-question-bounce absolute inset-0 z-10 flex items-center justify-center p-4">
              <QuestionMarkIcon />
            </div>
          </motion.div>
        </div>

        {/* Feature pills (desktop) */}
        <HeroFeatures />

        {/* Indicador "Ver más" (mobile) — en flujo, siempre dentro del viewport */}
        <motion.button
          {...reveal(0.24)}
          onClick={scrollToContent}
          className="group flex w-full flex-col items-center gap-2 pt-6 lg:hidden"
        >
          <span className="landing-mono text-[11px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/70">
            Ver más
          </span>
          <motion.span
            className="flex h-9 w-9 items-center justify-center border-2 border-[#0e0e0e] bg-[#f6f6f6] shadow-[3px_3px_0_0_#0e0e0e]"
            animate={reduce ? undefined : { y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-5 w-5 text-[#0e0e0e]" strokeWidth={2.5} />
          </motion.span>
        </motion.button>
      </div>

      {/* Tira inferior de wayfinding (solo desktop) */}
      <div className="relative z-10 mt-10 hidden border-t border-[#9e9e9e] bg-[#f6f6f6] lg:block" aria-hidden="true">
        <div className="mx-auto flex max-w-7xl items-stretch px-6">
          {HERO_STRIP.map((item, i) => (
            <div
              key={item}
              className={`landing-mono flex flex-1 items-center justify-center gap-2.5 py-3.5 text-[12px] font-black uppercase tracking-[0.12em] text-[#0e0e0e] ${i > 0 ? 'border-l border-[#9e9e9e]' : ''}`}
            >
              <span className="hero-square" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
