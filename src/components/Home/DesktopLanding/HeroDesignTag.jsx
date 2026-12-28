import { Link } from 'react-router-dom';

const ACCESOS = {
  configurador: { texto: '01 / ARMÁ TU PC', to: '/armatupc' },
  retiro: { texto: '02 / RETIRÁ', to: '/puntos-de-retiro' },
};

const Etiqueta = ({ parte }) => (
  <span className="relative inline-block p-[5px]">
    <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-2 border-l border-t border-[#0e0e0e]" />
    <span aria-hidden="true" className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-[#0e0e0e]" />
    <Link
      to={parte.to}
      className="font-landing block whitespace-nowrap bg-[#0e0e0e] px-2 py-1 text-[10px] font-black tracking-[0.08em] text-[#f6f6f6] transition-colors hover:bg-[#c8f519] hover:text-[#0e0e0e] lg:px-3 lg:text-[13px]"
      style={{ clipPath: 'polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px)' }}
    >
      {parte.texto}
    </Link>
  </span>
);

const Guia = ({ x, alto, abajo, parte }) => (
  <span
    className={`absolute w-px bg-[#0e0e0e] ${abajo ? 'top-0' : 'bottom-0'}`}
    style={{ left: x, height: alto }}
  >
    <span
      aria-hidden="true"
      className="hero-guide-ticks absolute inset-y-0 right-full w-[5px]"
    />
    <span className={`absolute left-0 flex items-center ${abajo ? 'bottom-0 translate-y-1/2' : 'top-0 -translate-y-1/2'}`}>
      <span aria-hidden="true" className="h-px w-3 bg-[#0e0e0e] lg:w-6" />
      <Etiqueta parte={parte} />
    </span>
  </span>
);

const Pestana = () => (
  <span
    className="font-landing inline-block bg-[#0e0e0e] px-5 py-2 text-[14px] font-black uppercase tracking-[0.08em] text-[#f6f6f6] lg:py-3 lg:text-[18px]"
    style={{ clipPath: 'polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)' }}
  >
    Catálogo de
  </span>
);

const HeroDesignTag = ({ variante }) => (
  <div className="relative w-full max-w-full text-[#0e0e0e]">
    {variante === 'arriba' ? (
      <div className="relative flex h-[84px] items-end lg:h-[100px]">
        <Pestana />
        <Guia x="32%" alto="68%" parte={ACCESOS.configurador} />
        <Guia x="52%" alto="30%" parte={ACCESOS.retiro} />
      </div>
    ) : (
      <div className="border-b-[3px] border-[#0e0e0e]">
        <Pestana />
      </div>
    )}

    <span
      className="landing-pixel mt-3 block whitespace-nowrap text-[clamp(2rem,9vw,6rem)] leading-[0.9]"
      style={{ letterSpacing: '0.16em', marginRight: '-0.16em' }}
    >
      tecnología
    </span>

    {variante === 'abajo' && (
      <div className="relative mt-2 h-[72px]">
        <Guia abajo x="4%" alto="45%" parte={ACCESOS.configurador} />
        <Guia abajo x="40%" alto="80%" parte={ACCESOS.retiro} />
      </div>
    )}

    {variante === 'lateral' && (
      <div className="absolute bottom-0 left-full ml-2 hidden h-[140px] w-[190px] xl:block">
        <svg aria-hidden="true" viewBox="0 0 190 140" className="absolute inset-0 h-full w-full" fill="none" stroke="#0e0e0e">
          <path d="M0 80L40 20H70M0 110L40 125H70" />
          <rect x="0" y="77" width="6" height="6" fill="#c8f519" />
          <rect x="0" y="107" width="6" height="6" fill="#c8f519" />
        </svg>
        <span className="absolute left-[70px] top-[20px] -translate-y-1/2">
          <Etiqueta parte={ACCESOS.configurador} />
        </span>
        <span className="absolute left-[70px] top-[125px] -translate-y-1/2">
          <Etiqueta parte={ACCESOS.retiro} />
        </span>
      </div>
    )}
  </div>
);

export default HeroDesignTag;
