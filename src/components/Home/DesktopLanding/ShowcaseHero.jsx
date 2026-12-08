import { ChevronLeft, ChevronRight, Zap, Globe } from 'lucide-react';
import { categoryPath } from '../../../seo/paths';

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
        relative flex h-full min-h-[200px] w-[78%] shrink-0 snap-center flex-col justify-between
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
          {title}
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

const ShowcaseHero = ({ onCategoryClick, mobileHeroPriority = true }) => {
  return (
    <section
      data-centerpiece="0.46"
      className="relative flex flex-col overflow-x-clip lg:h-[calc(100vh-104px)]"
    >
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

      <div className="relative mx-2 flex min-h-0 flex-1 flex-col lg:mx-[72px]">

        <div className="relative flex min-h-[440px] flex-col items-center justify-center gap-3 overflow-hidden border-b border-[#9e9e9e] px-2 pb-10 pt-16 lg:min-h-[220px] lg:flex-1 lg:gap-0 lg:px-0 lg:pb-8 lg:pt-0">

          <div
            className="hero-dots pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          <div
            className="hero-scan pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          <div className="absolute left-3 right-3 top-3 hidden items-start justify-between gap-2 lg:left-[22px] lg:right-[22px] lg:top-[22px] lg:flex lg:gap-3">
            <span className="inline-flex items-center gap-2 bg-[#0e0e0e] text-[#f6f6f6] border-[3px] border-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519] px-[0.9rem] py-[0.45rem] font-landing font-bold uppercase tracking-[0.08em] whitespace-nowrap -rotate-2 text-[11px] lg:text-[15px]">
              ⚡ Hardware · Periféricos · Gaming
            </span>

            <span className="inline-flex items-center gap-2 bg-[#0e0e0e] text-[#f6f6f6] border-[3px] border-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519] px-[0.9rem] py-[0.45rem] font-landing font-bold uppercase tracking-[0.08em] whitespace-nowrap bg-[#c8f519] text-[#0e0e0e] shadow-[5px_5px_0_0_#0e0e0e] hidden rotate-2 text-[15px] lg:inline-flex">
              ★ Catálogo virtual
            </span>
          </div>

          <div className="relative hidden w-full items-center justify-center lg:flex">
            <div
              className="hero-title hero-title-tech relative z-0 select-none whitespace-nowrap text-center lg:z-[-1]"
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

          <div className="relative flex w-full flex-col lg:hidden">
            <div className="flex items-start justify-between gap-2 pt-3">
              <span className="inline-flex items-center gap-2 bg-[#0e0e0e] text-[#f6f6f6] border-[3px] border-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519] px-[0.9rem] py-[0.45rem] font-landing font-bold uppercase tracking-[0.08em] whitespace-nowrap -ml-4 -rotate-1 text-[10px]">
                ⚡ Hardware · Periféricos · Gaming
              </span>
              <span className="inline-flex items-center gap-2 bg-[#0e0e0e] text-[#f6f6f6] border-[3px] border-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519] px-[0.9rem] py-[0.45rem] font-landing font-bold uppercase tracking-[0.08em] whitespace-nowrap bg-[#c8f519] text-[#0e0e0e] shadow-[5px_5px_0_0_#0e0e0e] -mr-5 rotate-1 text-[10px]">
                ★ Catálogo virtual
              </span>
            </div>

            <div className="relative mt-2 flex items-stretch gap-2 pl-2">
              <div
                className="hero-title hero-title-tech m-hero-title relative z-0 min-w-0 flex-1 select-none whitespace-nowrap"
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

              <aside className="m-sidepanel" aria-hidden="true">
                <span className="m-sidepanel-corner left-1 top-1 border-l-2 border-t-2" />
                <span className="m-sidepanel-corner right-1 top-1 border-r-2 border-t-2" />
                <span className="m-sidepanel-corner bottom-1 left-1 border-b-2 border-l-2" />
                <span className="m-sidepanel-corner bottom-1 right-1 border-b-2 border-r-2" />

                <span className="m-barcode" />
                <p className="m-sidepanel-list">
                  Buenos<br />Aires<br />Zona Sur
                </p>
                <Globe className="m-sidepanel-globe" strokeWidth={2.25} />
                <p className="m-sidepanel-est">Est.<br />2019</p>
              </aside>

              <div className="m-hero-bolt-wrap" aria-hidden="true">
                <div className="hero-bolt-float">
                  <picture className="contents">
                    <source
                      type="image/avif"
                      srcSet="/images/hero/herologo-640.avif 640w, /images/hero/herologo-960.avif 960w, /images/hero/herologo-1264.avif 1264w"
                      sizes="(max-width: 639px) 120vw, 62vw"
                    />
                    <img
                      src="/images/hero/herologo-960.webp"
                      srcSet="/images/hero/herologo-640.webp 640w, /images/hero/herologo-960.webp 960w, /images/hero/herologo-1264.webp 1264w"
                      sizes="(max-width: 639px) 120vw, 62vw"
                      alt=""
                      draggable={false}
                      loading={mobileHeroPriority ? 'eager' : 'lazy'}
                      fetchPriority={mobileHeroPriority ? 'high' : 'low'}
                      decoding="async"
                      width="1264"
                      height="843"
                      className="m-hero-bolt"
                    />
                  </picture>
                </div>
              </div>

              <span className="m-ministicker">
                Tecnología que te da ventaja
                <Zap className="h-3 w-3" strokeWidth={2.75} fill="currentColor" />
              </span>
            </div>

            <div className="px-4 pt-3">
              <p className="text-[15px] font-light leading-tight text-[#0e0e0e]">
                Catálogo virtual de
              </p>
              <p className="landing-pixel text-[27px] leading-[1.05] text-[#0e0e0e]">
                TECNOLOGÍA
              </p>
              <span className="m-tagline-bar" aria-hidden="true" />
            </div>
          </div>

          <div className="absolute bottom-3 left-3 right-3 hidden items-center gap-2 lg:bottom-[22px] lg:left-[22px] lg:right-[22px] lg:flex lg:gap-3">
            <span className="inline-flex items-center gap-2 bg-[#0e0e0e] text-[#f6f6f6] border-[3px] border-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519] px-[0.9rem] py-[0.45rem] font-landing font-bold uppercase tracking-[0.08em] whitespace-nowrap bg-[#c8f519] text-[#0e0e0e] shadow-[5px_5px_0_0_#0e0e0e] -rotate-1 flex-1 justify-center text-center text-[11px] lg:flex-none lg:text-[15px]">
              Catálogo virtual · Zona Sur, Buenos Aires
            </span>

            <span className="hero-square ml-auto hidden shrink-0 lg:block" aria-hidden="true" />
          </div>
        </div>

        <div className="relative hidden lg:grid lg:h-[clamp(260px,32vh,330px)] lg:grid-cols-[1.35fr_1.65fr_1fr]">

        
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

          <div aria-hidden="true" />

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

            <div className="flex h-[52px] items-stretch border-t border-[#9e9e9e] bg-[#f6f6f6]">
              <span className="font-landing flex flex-1 items-center justify-center text-[16px] font-black uppercase tracking-[0.04em]">
                Categorías:
              </span>

              <a
                href={categoryPath('Procesadores')}
                onClick={(event) => {
                  event.preventDefault();
                  onCategoryClick?.('Procesadores');
                }}
                className="flex w-[92px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519]"
                aria-label="Ver procesadores"
              >
                <ChevronLeft
                  className="h-5 w-5"
                  strokeWidth={2}
                />
              </a>

              <a
                href={categoryPath('Memorias RAM')}
                onClick={(event) => {
                  event.preventDefault();
                  onCategoryClick?.('Memorias RAM');
                }}
                className="flex w-[92px] items-center justify-center border-l border-[#9e9e9e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519]"
                aria-label="Ver memorias RAM"
              >
                <ChevronRight
                  className="h-5 w-5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="m-carousel relative z-30 mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5 pt-6 lg:hidden">
        {STEPS.map((step, i) => (
          <StepCard key={step.title} title={step.title} desc={step.desc} index={i} />
        ))}
        <span className="w-1 shrink-0" aria-hidden="true" />
      </div>

      <div className="relative z-30 mx-[72px] hidden h-[clamp(120px,16vh,150px)] shrink-0 lg:flex">
        {STEPS.map(({ title, desc }, i) => (
          <div
            key={title}
            style={{ flex: `${STEP_FLEX[i]} 1 0%` }}
            className={`
              group relative flex h-full min-w-0
              flex-col items-center justify-center gap-1.5 overflow-hidden
              border border-[#9e9e9e] bg-[#f6f6f6] px-5
              transition-colors duration-200
              hover:bg-[#0e0e0e]
              ${i > 0 ? '-ml-px' : ''}
            `}
          >
            <span
              className="
                font-landing absolute left-4 top-3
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
                font-landing relative z-10 max-w-full text-center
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

      <div className="hidden h-[28px] shrink-0 lg:block" aria-hidden="true" />
    </section>
  );
};

export default ShowcaseHero;
