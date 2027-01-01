const BARCODE_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to right, #0e0e0e 0 3px, transparent 3px 5px, #0e0e0e 5px 6px, transparent 6px 10px, #0e0e0e 10px 13px, transparent 13px 15px, #0e0e0e 15px 16px, transparent 16px 20px, #0e0e0e 20px 21px, transparent 21px 24px, #0e0e0e 24px 27px, transparent 27px 29px)',
};

const TICKS_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to right, #f6f6f6 0 1px, transparent 1px 6px)',
};

const SCAN_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, rgba(246, 246, 246, 0.07) 0 1px, transparent 1px 4px)',
};

const HeroTagCard = () => (
  <div
    className="hero-tag-card relative hidden shrink-0 overflow-hidden border-b border-[#9e9e9e] bg-[#0e0e0e] px-3 py-2.5 text-[#f6f6f6] lg:flex lg:h-[122px] lg:flex-col lg:justify-between"
    aria-hidden="true"
  >
    <span className="pointer-events-none absolute inset-0" style={SCAN_STYLE} />

    <span className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-[#c8f519]" />
    <span className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-white/30" />
    <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-white/30" />
    <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-[#c8f519]" />

    <div className="relative flex items-center justify-between gap-2">
      <span className="landing-pixel text-[13px] leading-none text-[#c8f519]">
        ELECTROSHOCK
        <sup className="ml-0.5 font-sans text-[8px] font-bold leading-none text-[#c8f519]">®</sup>
      </span>
      <span className="font-landing text-[8px] font-black leading-none tracking-[0.16em] text-white/50">
        © 2024
      </span>
    </div>

    <div className="relative flex items-center gap-3">
      <p className="font-sans text-[clamp(13px,1.15vw,17px)] font-bold uppercase leading-[1.04] tracking-[-0.01em] text-white">
        Todos los derechos <span className="text-[#c8f519]">reservados</span>
      </p>
      <span className="h-px flex-1 bg-[#f6f6f6]/15" />
      <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
        <span className="block h-2 w-2 bg-[#c8f519]" />
        <span className="block h-2 w-2 border border-white/30" />
        <span className="block h-2 w-2 border border-white/30" />
      </span>
    </div>

    <div className="relative flex items-end justify-between gap-3">
      <span className="flex items-end gap-2">
        <span className="hero-tag-barcode block bg-[#f6f6f6] px-1.5 pb-1 pt-1.5">
          <span className="block h-[18px] w-[116px]" style={BARCODE_STYLE} />
          <span className="mt-1 block text-center font-landing text-[6px] font-black leading-none tracking-[0.28em] text-[#0e0e0e]">
            8 901247 2024
          </span>
        </span>
        <span className="block h-[18px] w-8 opacity-50" style={TICKS_STYLE} />
      </span>
      <span className="flex flex-col items-end gap-1 pb-0.5">
        <img
          src="/jldevstudio.webp"
          alt=""
          aria-hidden="true"
          width="701"
          height="597"
          loading="lazy"
          decoding="async"
          className="block h-6 w-auto select-none object-contain"
        />
        <span className="landing-pixel text-[9px] leading-none text-white/70">
          JLSTUDIO
        </span>
      </span>
    </div>
  </div>
);

export default HeroTagCard;
