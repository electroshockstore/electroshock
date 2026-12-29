import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { categoryPath } from '../../../seo/paths';
import { CATALOG_CATEGORIES } from '../../../constants/catalogCategories';
import { fetchWithCache } from '../../../utils/api/fetchWithRetry';
import { useIsDesktop } from '../../../hooks/useMediaQuery';
import MobileHeroArtwork from './MobileHeroArtwork';
import HeroTag from './HeroTag';
import HeroTagCard from './HeroTagCard';
import HeroDesignTag, { HeroArmCallouts } from './HeroDesignTag';
import TextMotion from '../../ui/TextMotion';

const STEPS = [
  { title: 'Hacé tu pedido', desc: 'Sin anticipos de pago' },
  { title: 'Elegí donde retirar', desc: 'No hacemos envíos · No tenemos local' },
  { title: 'Revisá y pagá', desc: 'Todo en el momento' },
  { title: 'Canales oficiales', desc: 'WhatsApp y web oficial' },
];

const STEP_FLEX = [1.05, 1.45, 0.85, 1.15];

const StepCard = ({ title, desc, index }) => {
  const dark = index % 2 === 1;

  return (
    <div
      className={`
        m-step-card relative flex min-h-[200px] w-[78vw] shrink-0 snap-center flex-col justify-between self-stretch
        overflow-hidden border-[3px] p-4
        ${dark
          ? 'border-[#0e0e0e] bg-[#0e0e0e] shadow-[7px_7px_0_0_#c8f519]'
          : 'border-[#0e0e0e] bg-[#f6f6f6] shadow-[7px_7px_0_0_#0e0e0e]'
        }
      `}
    >
      <div
        className={`pointer-events-none absolute inset-0 opacity-[0.06] ${dark ? 'invert' : ''}`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #0e0e0e 0, #0e0e0e 1px, transparent 0, transparent 9px)',
        }}
        aria-hidden="true"
      />

      <span className={`absolute left-2 top-2 h-2 w-2 border-l-2 border-t-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute right-2 top-2 h-2 w-2 border-r-2 border-t-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute bottom-2 left-2 h-2 w-2 border-b-2 border-l-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute bottom-2 right-2 h-2 w-2 border-b-2 border-r-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />

      <div className="relative flex items-start justify-between">
        <span
          className={`landing-pixel text-4xl leading-none ${dark ? 'text-[#c8f519]' : 'text-[#0e0e0e]'}`}
        >
          0{index + 1}
        </span>
        <span
          className={`flex h-8 w-8 items-center justify-center border-2 ${dark ? 'border-[#c8f519] text-[#c8f519]' : 'border-[#0e0e0e] text-[#0e0e0e]'}`}
        >
          <Zap className="h-4 w-4" strokeWidth={2.75} fill="currentColor" />
        </span>
      </div>

      <div className="relative flex flex-col gap-2">
        <span
          className={`font-black uppercase leading-[0.92] tracking-[-0.03em] text-2xl ${dark ? 'text-[#f6f6f6]' : 'text-[#0e0e0e]'}`}
        >
          <TextMotion variant="mark" when="view" style={{ '--text-mark': dark ? '#c8f519' : '#0e0e0e' }}>{title}</TextMotion>
        </span>
        <span
          className={`font-landing text-[11px] font-bold leading-snug ${dark ? 'text-[#c8f519]' : 'text-[#404040]'}`}
        >
          {desc}
        </span>
      </div>

      <span
        className={`relative h-[5px] w-12 ${dark ? 'bg-[#c8f519]' : 'bg-[#0e0e0e]'}`}
        aria-hidden="true"
      />
    </div>
  );
};

const VARIANTE = 'arriba';

const HERO_INDEX = [
  { num: '01', label: 'Hardware' },
  { num: '02', label: 'Periféricos', accent: true },
  { num: '03', label: 'Gaming' },
];

const HeroIndex = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchWithCache('/data/catalog-summary.json')
      .then((summary) => {
        if (alive) setStats(summary);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div
      className="hero-index hidden min-h-0 flex-1 flex-col justify-center border-t border-[#9e9e9e] px-3 py-3 lg:flex"
      aria-hidden="true"
    >
      <div className="hero-index-detect relative mx-1 border border-[#65a30d]/70 px-2.5 pb-2.5 pt-3">
        <span className="absolute -left-1 -top-1 h-3.5 w-3.5 border-l-2 border-t-2 border-[#3f6212]" />
        <span className="absolute -right-1 -top-1 h-3.5 w-3.5 border-r-2 border-t-2 border-[#3f6212]" />
        <span className="absolute -bottom-1 -left-1 h-3.5 w-3.5 border-b-2 border-l-2 border-[#3f6212]" />
        <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 border-b-2 border-r-2 border-[#3f6212]" />

        <span className="hero-index-detect-label absolute -top-2.5 left-2 bg-[#c8f519] px-1.5 py-[3px] font-sans text-[8px] font-black uppercase leading-none tracking-[0.14em] text-[#0e0e0e]">
          Categorías · Detectado
        </span>

        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[9px] font-semibold uppercase leading-none tracking-[0.22em] text-[#0e0e0e]/40">
            Catálogo
          </span>
          <span className="font-sans text-[9px] font-medium leading-none tracking-[0.08em] text-[#0e0e0e]/30">
            01—03
          </span>
        </div>

        <ul className="flex flex-col gap-[3px]">
          {HERO_INDEX.map(({ num, label, accent }) => (
            <li
              key={num}
              className={`flex items-baseline gap-2.5 px-1.5 py-[3px] ${
                accent ? 'bg-[#c8f519]' : ''
              }`}
            >
              <span
                className={`font-sans text-[9px] font-bold leading-none tabular-nums ${
                  accent ? 'text-[#0e0e0e]/60' : 'text-[#0e0e0e]/35'
                }`}
              >
                {num}
              </span>
              <span className="font-sans text-[clamp(15px,1.45vw,21px)] font-black uppercase leading-[0.95] tracking-[-0.035em] text-[#0e0e0e]">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <span className="hero-index-stats absolute -bottom-2.5 left-2 bg-[#0e0e0e] px-2 py-[3px] font-sans text-[8px] font-bold uppercase leading-none tracking-[0.12em] text-[#c8f519]">
          {CATALOG_CATEGORIES.length} Categorías · {stats?.products ?? '···'} Productos ·{' '}
          {stats?.brands ?? '···'} Marcas
        </span>
      </div>
    </div>
  );
};

const TituloGigante = () => (
  <svg
    viewBox="0 0 1000 340"
    className="block h-auto w-full lg:h-full"
    role="img"
    aria-label="Catálogo de tecnología"
  >
    <clipPath id="corte-tecnologia">
      <rect x="0" y="0" width="1000" height="135" />
      <rect x="0" y="229" width="1000" height="111" />
    </clipPath>
    <text
      x="0"
      y="330"
      textLength="1000"
      lengthAdjust="spacingAndGlyphs"
      clipPath="url(#corte-tecnologia)"
      className="landing-pixel"
      fill="#c8f519"
      stroke="#0e0e0e"
      strokeWidth="1"
      style={{ fontSize: 380, letterSpacing: 0 }}
    >
      TECNOLOGÍA
    </text>
    <text
      x="500"
      y="211"
      textAnchor="middle"
      textLength="960"
      lengthAdjust="spacing"
      fill="#0e0e0e"
      style={{ fontFamily: "'Outfit', 'Inter', sans-serif", fontSize: 80, fontWeight: 900 }}
    >
      CATÁLOGO
    </text>
  </svg>
);

const ShowcaseHero = ({ onCategoryClick }) => {
  const isDesktop = useIsDesktop();
  const carouselRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const syncActiveStep = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const center = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    let nearest = 0;
    let nearestDistance = Infinity;
    carousel.querySelectorAll('.m-step-card').forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = index;
      }
    });
    setActiveStep((prev) => (prev === nearest ? prev : nearest));
  };

  const goToStep = (index) => {
    setActiveStep(index);
    const carousel = carouselRef.current;
    const card = carousel?.querySelectorAll('.m-step-card')[index];
    if (!carousel || !card || typeof carousel.scrollTo !== 'function') return;
    const carouselRect = carousel.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const left = carousel.scrollLeft + (cardRect.left + cardRect.width / 2) - (carouselRect.left + carouselRect.width / 2);
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    carousel.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  return (
    <section
      data-centerpiece="0.46"
      className="hero-runway relative flex min-h-0 flex-col lg:overflow-x-clip"
    >
      <div
        data-centerpiece-anchor
        className="hero-sticky relative flex min-h-0 flex-1 flex-col"
      >
        <div
          className="hero-frame-grid pointer-events-none absolute inset-y-0 left-2 right-2 z-[-2] grid grid-cols-4 lg:left-[72px] lg:right-[72px]"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={i > 0 ? 'border-l border-[#9e9e9e]' : ''}
            />
          ))}
        </div>

        <div className="relative mx-2 flex min-h-0 flex-1 flex-col lg:mx-[72px]">
          <h2 className="sr-only">Catálogo de tecnología</h2>
          <div className="m-hero-stage relative flex min-h-[300px] flex-1 flex-col items-center justify-center border-b border-[#9e9e9e] px-2 pb-8 pt-8 lg:min-h-[220px] lg:overflow-hidden lg:px-0 lg:pb-8 lg:pt-0">
            <div
              className="hero-dots pointer-events-none absolute inset-0 z-[-2]"
              aria-hidden="true"
            />

            <div
              className="hero-scan pointer-events-none absolute inset-0 z-[-2]"
              aria-hidden="true"
            />

            <div className="relative flex w-full items-center justify-center">
              <div
                className="hero-title hero-title-tech relative z-[-1] select-none whitespace-nowrap text-center"
                aria-hidden="true"
              >
                <span
                  className="hero-word hero-word-electro"
                  data-text="ELECTRO"
                  aria-hidden="true"
                >
                  ELECTRO
                </span>

                <span
                  className="hero-title-accent hero-word hero-word-shock"
                  data-text="SHOCK"
                  aria-hidden="true"
                >
                  SHOCK
                </span>
              </div>
            </div>

            <div
              className="lg:hidden"
              style={{ height: 'calc(12vw - 17px)' }}
              aria-hidden="true"
            />

            <div className="hero-tag-footer relative z-[45] flex w-full items-start justify-end lg:z-10 lg:mt-0 lg:h-0 lg:justify-start">
              <HeroTag className="unmask-tag--red unmask-tag--hero lg:mt-8">
                <span className="block">
                  <span className="whitespace-nowrap">Hardware · Periféricos</span>{' '}
                  <span className="hidden lg:inline">·</span>{' '}
                  <span className="block whitespace-nowrap lg:inline">Gaming · Consolas</span>
                </span>
              </HeroTag>
            </div>

            <div className="hero-fist-space w-full flex-1 lg:hidden" aria-hidden="true" />

            {!isDesktop && (
              <div className="hero-design-tag-mobile relative z-10 w-full">
                <HeroDesignTag variante="mobile" />
              </div>
            )}

            <div aria-hidden="true" className="hero-reduced-art pointer-events-none absolute inset-0" />
          </div>

          <div className="hero-info-row relative hidden lg:grid lg:h-[clamp(300px,42vh,420px)] lg:grid-cols-[3fr_1fr]">
            <div className="hero-copy relative z-10 hidden min-h-0 min-w-0 flex-col items-center justify-center gap-4 p-2 lg:flex lg:px-5 lg:py-2">
              {VARIANTE === 'gigante' ? (
                <TituloGigante />
              ) : (
                <HeroDesignTag variante={VARIANTE} />
              )}
            </div>

            <div className="flex min-h-0 flex-col justify-between">
              <HeroTagCard />

              {isDesktop && <HeroIndex />}

              <div className="hidden h-[52px] items-stretch border-t border-[#9e9e9e] bg-[#f6f6f6] lg:flex">
                <span className="font-landing flex flex-1 items-center justify-center text-[13px] font-black uppercase tracking-[0.04em] lg:text-[16px]">
                  Categorías:
                </span>

                <a
                  href={categoryPath('Procesadores')}
                  onClick={(event) => {
                    event.preventDefault();
                    onCategoryClick?.('Procesadores');
                  }}
                  className="flex w-[72px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519] lg:w-[92px]"
                  aria-label="Ver procesadores"
                >
                  <ChevronLeft
                    className="h-4 w-4 lg:h-5 lg:w-5"
                    strokeWidth={2}
                  />
                </a>

                <a
                  href={categoryPath('Memorias RAM')}
                  onClick={(event) => {
                    event.preventDefault();
                    onCategoryClick?.('Memorias RAM');
                  }}
                  className="flex w-[72px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519] lg:w-[92px]"
                  aria-label="Ver memorias RAM"
                >
                  <ChevronRight
                    className="h-4 w-4 lg:h-5 lg:w-5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </div>

          {VARIANTE !== 'gigante' && <HeroArmCallouts />}
        </div>

        <div className="hero-steps-space" aria-hidden="true" />
      </div>

      <div className="hero-steps-pin">
        <div className="m-carousel-wrap lg:hidden">
          <div
            ref={carouselRef}
            onScroll={syncActiveStep}
            className="m-carousel relative z-10 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain pb-3 pt-2"
          >
            {STEPS.map((step, i) => (
              <StepCard key={step.title} title={step.title} desc={step.desc} index={i} />
            ))}
            <span aria-hidden="true" className="m-carousel-end shrink-0" />
          </div>

          <div className="flex items-center justify-center gap-2 pb-6 pt-3" role="group" aria-label="Pasos para retirar">
            {STEPS.map((step, i) => (
              <button
                key={step.title}
                type="button"
                className={`m-carousel-dot h-2 rounded-full transition-all duration-200 motion-reduce:transition-none ${i === activeStep ? 'w-6 bg-[#0e0e0e]' : 'w-2 bg-[#0e0e0e]/25'}`}
                aria-label={`Ir al paso ${i + 1}: ${step.title}`}
                aria-current={i === activeStep ? 'true' : 'false'}
                onClick={() => goToStep(i)}
              />
            ))}
          </div>
        </div>

        <div className="hero-steps relative z-30 mx-3 hidden shrink-0 lg:mx-[72px] lg:flex lg:h-[clamp(120px,16vh,150px)]">
          {STEPS.map(({ title, desc }, i) => (
            <div
              key={title}
              style={{ flex: `${STEP_FLEX[i]} 1 0%` }}
              className="
                hero-step group relative flex min-h-[118px] min-w-0
                flex-col items-center justify-center gap-1 overflow-hidden
                border border-[#9e9e9e] bg-[#f6f6f6] px-2 py-4
                transition-colors duration-200
                hover:bg-[#0e0e0e]
                lg:min-h-0 lg:gap-1.5 lg:px-5 lg:py-0
              "
            >
              <span
                className="
                  font-landing absolute left-2 top-2
                  text-[10px] font-black tracking-[0.12em]
                  text-[#858585] transition-colors
                  group-hover:text-[#c8f519]
                  lg:left-4 lg:top-3 lg:text-[12px]
                "
              >
                0{i + 1}
              </span>

              <Zap
                className="absolute right-2 top-2 h-3 w-3 text-[#9e9e9e] transition-colors duration-200 group-hover:text-[#c8f519] lg:right-4 lg:top-3 lg:h-4 lg:w-4"
                strokeWidth={1.75}
                fill="currentColor"
                aria-hidden="true"
              />

              <span
                className="
                  relative z-10 max-w-full text-center
                  font-black uppercase
                  text-[13px]
                  leading-[0.95] tracking-[-0.04em]
                  text-[#0e0e0e]
                  transition-colors duration-200
                  group-hover:text-[#c8f519]
                  lg:text-[clamp(20px,2.2vw,34px)]
                "
              >
                <TextMotion variant="mark" when="view" delay={i * 35} style={{ '--text-mark': 'currentColor' }}>{title}</TextMotion>
              </span>

              <span
                className="
                  font-landing relative z-10 max-w-full text-center
                  text-[10px] font-bold leading-snug
                  text-[#404040]
                  transition-colors duration-200
                  group-hover:text-[#f6f6f6]/90
                  lg:text-[13px]
                "
              >
                {desc}
              </span>

              <span
                aria-hidden="true"
                className="
                  absolute bottom-0 left-0 h-[4px] w-0
                  bg-[#c8f519]
                  transition-all duration-300
                  group-hover:w-full
                  lg:h-[5px]
                "
              />
            </div>
          ))}
        </div>
      </div>
      {!isDesktop && <MobileHeroArtwork />}
    </section>
  );
};

export default ShowcaseHero;
