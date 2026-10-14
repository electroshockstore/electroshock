import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';

const STEPS = [
  { title: 'Hacé tu pedido', desc: 'Sin anticipos de pago' },
  { title: 'Elegí donde retirar', desc: 'No hacemos envíos · No tenemos local' },
  { title: 'Revisá y pagá', desc: 'Todo en el momento' },
  { title: 'Canales oficiales', desc: 'WhatsApp y web oficial' },
];

const STEP_FLEX = [1.05, 1.45, 0.85, 1.15];

/** Card de paso (mobile) — brutalista, alternando blanco / negro. */
const StepCard = ({ title, desc, index }) => {
  const dark = index % 2 === 1;

  return (
    <div
      className={`
        relative flex h-full min-h-[200px] w-[78%] shrink-0 snap-center flex-col justify-between
        overflow-hidden border-[3px] p-4
        ${dark
          ? 'border-[#0e0e0e] bg-[#0e0e0e] shadow-[7px_7px_0_0_#c8f519]'
          : 'border-[#0e0e0e] bg-[#f6f6f6] shadow-[7px_7px_0_0_#0e0e0e]'
        }
      `}
    >
      {/* Trama diagonal (micro-detalle) */}
      <div
        className={`pointer-events-none absolute inset-0 opacity-[0.06] ${dark ? 'invert' : ''}`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #0e0e0e 0, #0e0e0e 1px, transparent 0, transparent 9px)',
        }}
        aria-hidden="true"
      />

      {/* Esquinas (micro-detalle) */}
      <span className={`absolute left-2 top-2 h-2 w-2 border-l-2 border-t-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute right-2 top-2 h-2 w-2 border-r-2 border-t-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute bottom-2 left-2 h-2 w-2 border-b-2 border-l-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />
      <span className={`absolute bottom-2 right-2 h-2 w-2 border-b-2 border-r-2 ${dark ? 'border-[#c8f519]' : 'border-[#0e0e0e]'}`} aria-hidden="true" />

      {/* Índice + rayo */}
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

      {/* Texto */}
      <div className="relative flex flex-col gap-2">
        <span
          className={`font-black uppercase leading-[0.92] tracking-[-0.03em] text-2xl ${dark ? 'text-[#f6f6f6]' : 'text-[#0e0e0e]'}`}
        >
          {title}
        </span>
        <span
          className={`landing-mono text-[11px] font-bold leading-snug ${dark ? 'text-[#c8f519]' : 'text-[#404040]'}`}
        >
          {desc}
        </span>
      </div>

      {/* Acento inferior */}
      <span
        className={`relative h-[5px] w-12 ${dark ? 'bg-[#c8f519]' : 'bg-[#0e0e0e]'}`}
        aria-hidden="true"
      />
    </div>
  );
};

/**
 * ShowcaseHero — hero del landing.
 *
 * Desktop (lg+): layout de la referencia (grilla 4 col, titular, tile +
 * categorías, tira de 4 pasos).
 * Mobile (<lg): mismo lenguaje visual con layout adaptado: pattern de
 * circuito + rayo con parallax, sin barras laterales, y los pasos como
 * carousel de cards alternadas (blanco / negro).
 */
const ShowcaseHero = ({ onCategoryClick }) => {
  return (
    <section
      data-centerpiece="0.46"
      className="relative flex flex-col overflow-x-clip lg:h-[calc(100vh-104px)]"
    >
      {/* Grilla vertical — solo desktop (en mobile recorta espacio) */}
      <div
        className="pointer-events-none absolute inset-y-0 left-[72px] right-[72px] z-0 hidden grid-cols-4 lg:grid"
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={i > 0 ? 'border-l border-[#9e9e9e]' : ''}
          />
        ))}
      </div>

      {/* Área principal */}
      <div className="relative z-10 mx-4 flex min-h-0 flex-1 flex-col lg:mx-[72px]">

        {/* Fila 1: título BRUTALISTA full-bleed (como la referencia) */}
        <div className="relative flex min-h-[540px] flex-col items-center justify-center gap-3 overflow-hidden border-y-4 border-[#0e0e0e] px-0 pb-14 pt-20 lg:min-h-[420px] lg:flex-1 lg:gap-0 lg:pb-14 lg:pt-16">

          <div
            className="hero-dots pointer-events-none absolute inset-0 opacity-40"
            aria-hidden="true"
          />

          <div
            className="hero-scan pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          {/* Cintas superiores: stickers rotados que pisan el borde */}
          <div className="absolute left-3 right-3 top-4 flex items-start justify-between gap-2 lg:left-[22px] lg:right-[22px] lg:top-5">
            <span className="brutal-tape -rotate-2 text-[11px] lg:text-[15px]">
              ⚡ Hardware · Periféricos · Gaming
            </span>

            <span className="brutal-tape brutal-tape-lime hidden rotate-2 text-[11px] sm:inline-flex lg:text-[15px]">
              ★ Catálogo virtual
            </span>
          </div>

          {/* Título gigante + puño AL FRENTE tapando el centro */}
          <div className="relative flex w-full items-center justify-center">
            <h1
              className="hero-title hero-title-tech relative z-[1] select-none whitespace-nowrap text-center"
              aria-label="Electro Shock"
            >
              <span
                className="hero-word"
                data-text="ELECTRO"
                aria-hidden="true"
              >
                ELECTRO
              </span>

              <span
                className="hero-title-accent hero-word"
                data-text="SHOCK"
                aria-hidden="true"
              >
                SHOCK
              </span>
            </h1>

            <img
              src="/herologo.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="hero-fist-front"
            />
          </div>

          {/* Cinta inferior + marquee */}
          <div className="absolute bottom-4 left-3 right-3 flex items-center justify-between gap-2 lg:bottom-5 lg:left-[22px] lg:right-[22px]">
            <span className="brutal-tape brutal-tape-lime -rotate-1 text-[11px] lg:text-[15px]">
              Catálogo virtual · Zona Sur, Buenos Aires
            </span>

            <span className="hero-square hidden rotate-12 sm:block" aria-hidden="true" />
          </div>
        </div>

        {/* Marquee brutalista: tira negra con texto lima */}
        <div className="brutal-marquee relative z-10" aria-hidden="true">
          <div className="brutal-marquee-track">
            {[0, 1].map((n) => (
              <span key={n}>
                ⚡ Catálogo virtual <b>///</b> Zona Sur, Buenos Aires <b>///</b> Componentes PC <b>///</b> Gaming <b>///</b> Periféricos <b>///</b> Revisá y pagá al retirar <b>///</b>
              </span>
            ))}
          </div>
        </div>

        {/* Fila 2: descripción, espacio visual y categorías — SOLO desktop */}
        <div className="relative hidden lg:grid lg:h-[clamp(260px,32vh,330px)] lg:grid-cols-[1.35fr_1.65fr_1fr]">

        
{/* Columna 1: titular brutalista */}
<div className="flex flex-col justify-center p-5 xl:p-8">
  <p
    aria-label="Catálogo virtual de componentes y tecnología"
    className="leading-[0.88] tracking-[-0.055em] text-[#0e0e0e]"
    style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}
  >
    <span className="block whitespace-nowrap text-[clamp(2.8rem,5vw,5rem)] font-light">
      Catálogo
    </span>

    <span className="mt-2 block whitespace-nowrap text-[clamp(2.5rem,4.4vw,4.4rem)] font-light">
      virtual de
    </span>

    <span className="landing-pixel mt-3 block text-[clamp(3.5rem,6vw,6rem)] leading-[0.9]">
      tecnología
    </span>
  </p>
</div>



          {/* Columna 2: espacio para el puño y el robot */}
          <div aria-hidden="true" />

          {/* Columna 4: tile y categorías */}
          <div className="flex flex-col justify-between">
            <div className="hero-tile relative flex h-[190px] w-[190px] items-center justify-center">
              <span
                className="hero-tile-corner left-[21px] top-[21px]"
                aria-hidden="true"
              />

              <span
                className="hero-tile-corner right-[21px] top-[21px]"
                aria-hidden="true"
              />

              <span
                className="hero-tile-corner bottom-[21px] left-[21px]"
                aria-hidden="true"
              />

              <span
                className="hero-tile-corner bottom-[21px] right-[21px]"
                aria-hidden="true"
              />

              <Zap
                className="h-16 w-16 text-cyber-lime"
                strokeWidth={1.5}
                fill="currentColor"
              />
            </div>

            {/* Barra de categorías */}
            <div className="flex h-[52px] items-stretch border-t border-[#9e9e9e] bg-[#f6f6f6]">
              <span className="landing-mono flex flex-1 items-center justify-center text-[16px] font-black uppercase tracking-[0.04em]">
                Categorías:
              </span>

              <button
                type="button"
                onClick={() => onCategoryClick?.('Procesadores')}
                className="flex w-[92px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519]"
                aria-label="Ver todas las categorías"
              >
                <ChevronLeft
                  className="h-5 w-5"
                  strokeWidth={2}
                />
              </button>

              <button
                type="button"
                onClick={() => onCategoryClick?.('Memorias RAM')}
                className="flex w-[92px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519]"
                aria-label="Ver más categorías"
              >
                <ChevronRight
                  className="h-5 w-5"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pasos — MOBILE: carousel brutalista alternado */}
      <div className="m-carousel relative z-30 mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5 pt-6 lg:hidden">
        {STEPS.map((step, i) => (
          <StepCard key={step.title} title={step.title} desc={step.desc} index={i} />
        ))}
        <span className="w-1 shrink-0" aria-hidden="true" />
      </div>

      {/* Pasos — DESKTOP: tira de 4 */}
      <div className="relative z-30 mx-[72px] hidden h-[clamp(120px,16vh,150px)] shrink-0 lg:flex">
        {STEPS.map(({ title, desc }, i) => (
          <div
            key={title}
            style={{ flex: `${STEP_FLEX[i]} 1 0%` }}
            className={`
              group relative flex h-full min-w-0
              flex-col items-center justify-center gap-1.5 overflow-hidden
              border-2 border-[#0e0e0e] bg-[#f6f6f6] px-5
              transition-colors duration-200
              hover:bg-[#0e0e0e]
              ${i > 0 ? '-ml-0.5' : ''}
            `}
          >
            <span
              className="
                landing-mono absolute left-4 top-3
                text-[12px] font-black tracking-[0.12em]
                text-[#858585] transition-colors
                group-hover:text-[#c8f519]
              "
            >
              0{i + 1}
            </span>

            <Zap
              className="absolute right-4 top-3 h-4 w-4 text-[#9e9e9e] transition-colors duration-200 group-hover:text-[#c8f519]"
              strokeWidth={1.75}
              fill="currentColor"
              aria-hidden="true"
            />

            <span
              className="
                relative z-10 max-w-full text-center
                font-black uppercase
                text-[clamp(20px,2.2vw,34px)]
                leading-[0.95] tracking-[-0.04em]
                text-[#0e0e0e]
                transition-colors duration-200
                group-hover:text-[#c8f519]
              "
            >
              {title}
            </span>

            <span
              className="
                landing-mono relative z-10 max-w-full text-center
                text-[13px] font-bold leading-snug
                text-[#404040]
                transition-colors duration-200
                group-hover:text-[#f6f6f6]/90
              "
            >
              {desc}
            </span>

            <span
              aria-hidden="true"
              className="
                absolute bottom-0 left-0 h-[5px] w-0
                bg-[#c8f519]
                transition-all duration-300
                group-hover:w-full
              "
            />
          </div>
        ))}
      </div>

      {/* Continuación de la grilla (desktop) */}
      <div className="hidden h-[28px] shrink-0 lg:block" aria-hidden="true" />
    </section>
  );
};

export default ShowcaseHero;
