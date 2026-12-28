
const PEDESTAL_MASK =
  'linear-gradient(to bottom, black 62%, transparent 97%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)';


const PedestalBase = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
    <div className="absolute -bottom-[45%] left-1/2 h-[65%] w-[130%] -translate-x-1/2 rounded-[100%] bg-black/15 blur-2xl" />
    <div className="absolute -bottom-[18%] left-[2%] h-[55%] w-[46%] rounded-[100%] bg-white/35 blur-2xl" />
    <div className="absolute -bottom-[22%] right-0 h-[60%] w-[48%] rounded-[100%] bg-white/30 blur-2xl" />
    <div className="absolute bottom-[-10%] left-1/2 h-[34%] w-[74%] -translate-x-1/2 rounded-[100%] bg-black/35 blur-lg" />
    <img
      src="/images/ofertas_design/pedestal.avif"
      alt=""
      loading="lazy"
      decoding="async"
      className="relative block w-full object-contain"
      style={{
        WebkitMaskImage: PEDESTAL_MASK,
        maskImage: PEDESTAL_MASK,
        WebkitMaskComposite: 'source-in',
        maskComposite: 'intersect',
      }}
    />
    <div className="absolute inset-x-[10%] top-0 h-[45%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(200,245,25,0.22),transparent_70%)]" />
    <div className="absolute left-1/2 top-[12%] h-[22%] w-[58%] -translate-x-1/2 rounded-[100%] bg-black/20 blur-md" />
    <div className="absolute left-1/2 top-[18%] h-[16%] w-[38%] -translate-x-1/2 rounded-[100%] bg-black/35 blur-sm" />
  </div>
);

export default PedestalBase;
