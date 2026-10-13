import OffsetGlowCTA from '../../Shared/OffsetGlowCTA';

/**
 * CTA + stats del hero. Visible en mobile y desktop (lenguaje claro).
 */
const HeroCTA = ({ onSeePoints }) => {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-stretch">
      <OffsetGlowCTA
        label="Ver puntos de retiro"
        size="lg"
        onClick={onSeePoints}
        className="text-sm uppercase tracking-wider"
        frontClassName="w-full"
      />

      <div className="flex items-stretch gap-4 border-2 border-[#0e0e0e] bg-[#f6f6f6] px-4 py-2 shadow-[4px_4px_0_0_#0e0e0e]">
        <div className="flex flex-col items-center justify-center">
          <span className="landing-pixel text-2xl leading-none tracking-tight text-[#0e0e0e]">2</span>
          <span className="landing-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            Puntos
          </span>
        </div>
        <span className="w-px self-stretch bg-[#0e0e0e]/15" aria-hidden="true" />
        <div className="flex flex-col items-center justify-center">
          <span className="landing-mono text-lg font-black leading-none tracking-tight text-[#0e0e0e]">
            Coordinar
          </span>
          <span className="landing-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            Horarios
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroCTA;
