import { useNavigate } from 'react-router-dom';
import { ChevronRight, Wrench } from 'lucide-react';

import CardTag from './CardTag';
import InfoBand from './InfoBand';

const MobileConfiguradorCard = () => {
  const navigate = useNavigate();

  return (
    <article
      data-configurador-mobile
      className="group relative flex h-full flex-col overflow-hidden border-[3px] border-[#0e0e0e] bg-[#f6f6f6] shadow-[6px_6px_0_0_#0e0e0e]"
    >
      <div className="relative z-10 flex items-stretch justify-between border-b-[3px] border-[#0e0e0e] bg-[#0e0e0e]">
        <span className="font-landing inline-flex items-center gap-1.5 bg-[#c8f519] px-3 py-2.5 text-[clamp(9px,2.7vw,11px)] font-black uppercase tracking-[0.1em] text-[#0e0e0e]">
          <Wrench className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
          Elegí tus componentes
        </span>

        <span className="font-landing inline-flex items-center whitespace-nowrap px-3 text-[clamp(9px,2.7vw,11px)] font-black uppercase tracking-[0.16em] text-[#c8f519]">
          PC BUILD / 01
        </span>
      </div>

      <div className="relative isolate h-[clamp(210px,58vw,300px)] overflow-hidden border-b-[3px] border-[#0e0e0e] bg-[#eeeeee]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 42%, rgba(200,245,25,0.55), rgba(200,245,25,0.16) 44%, transparent 74%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(#0e0e0e14 1px, transparent 1px), linear-gradient(90deg, #0e0e0e14 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <span aria-hidden="true" className="absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-[#0e0e0e]" />
        <span aria-hidden="true" className="absolute right-2 top-2 h-2.5 w-2.5 border-r-2 border-t-2 border-[#0e0e0e]" />
        <span aria-hidden="true" className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#0e0e0e]" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#0e0e0e]" />

        <img
          src="/images/arma_tu_pc.webp"
          alt="Armá tu combo ideal"
          loading="lazy"
          decoding="async"
          width="960"
          height="576"
          className="
            absolute inset-0 h-full w-full
            object-contain object-center p-3
            contrast-110 saturate-110
            [transform:translateZ(0)] [backface-visibility:hidden]
          "
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f6f6f6] to-transparent"
        />

        <span
          aria-hidden="true"
          className="landing-pixel absolute bottom-1.5 right-2.5 text-4xl leading-none text-[#0e0e0e]"
        >
          01
        </span>
      </div>

      <div className="relative flex flex-1 flex-col gap-4 p-5 pt-8">
        <span className="font-landing absolute left-4 top-0 z-20 -translate-y-1/2 border-[3px] border-[#0e0e0e] bg-[#0e0e0e] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#c8f519] shadow-[3px_3px_0_0_#c8f519]">
          Configurador
        </span>

        <h3 className="text-[clamp(2rem,10.1vw,2.75rem)] font-black uppercase leading-[0.84] tracking-[-0.05em] text-[#0e0e0e]">
          Armá tu
          <br />
          <span className="relative mt-2 inline-block -rotate-1 whitespace-nowrap border-[3px] border-[#0e0e0e] bg-[#c8f519] px-2 pb-1.5 pt-1 shadow-[5px_5px_0_0_#0e0e0e]">
            Combo ideal
          </span>
        </h3>

        <InfoBand>
          <p className="font-landing text-[12px] font-bold uppercase leading-relaxed tracking-[0.02em] text-white">
            Seleccioná cada pieza por tu cuenta.{' '}
            <span className="text-[#c8f519]">
              Te avisamos si algún componente no es compatible.
            </span>
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <CardTag>Pieza por pieza</CardTag>
            <CardTag variant="lime">Compatibilidad</CardTag>
          </div>
        </InfoBand>

        <button
          type="button"
          onClick={() => navigate('/armatupc')}
          className="
            font-landing group/cta flex w-full touch-manipulation items-center justify-between gap-2
            border-[3px] border-[#0e0e0e] bg-[#c8f519] px-4 py-4
            text-[clamp(11px,3.4vw,13px)] font-black uppercase tracking-[0.1em] text-[#0e0e0e]
            shadow-[5px_5px_0_0_#0e0e0e]
            transition-[transform,box-shadow] duration-150
            active:translate-x-[4px] active:translate-y-[4px] active:shadow-none
          "
        >
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Wrench className="h-4 w-4 shrink-0" strokeWidth={3} />
            Empezar a elegir
          </span>
          <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={3} />
        </button>
      </div>
    </article>
  );
};

export default MobileConfiguradorCard;
