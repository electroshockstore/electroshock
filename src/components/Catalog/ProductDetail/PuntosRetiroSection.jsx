import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import OffsetGlowCTA from '../../ui/OffsetGlowCTA';
import { ImportantRulesBentoGrid } from '../../PuntosRetiro';
import { IMPORTANT_RULES } from '../../PuntosRetiro/constants';
import TextMotion from '../../ui/TextMotion';
import MotionReveal from '../../ui/MotionReveal';
import EnergyRule from '../../ui/EnergyRule';

const PuntosRetiroSection = () => {
  const navigate = useNavigate();

  return (
    <MotionReveal animation="fade-in" duration={0.55}>
      <div className="relative">
        <div className="relative overflow-hidden text-center mb-4 sm:mb-6">
          <span
            aria-hidden="true"
            className="scroll-drift-soft pointer-events-none absolute -right-2 top-0 select-none font-black leading-none text-gray-900/[0.05] text-[clamp(4rem,12vw,8rem)]"
            style={{ fontFamily: "'Bebas Neue','Arial Black',sans-serif" }}
          >
            02
          </span>

          <div className="relative mb-4 flex items-center justify-center gap-3 sm:mb-5">
            <span className="hidden h-px w-10 bg-[#0e0e0e] sm:block" />
            <span className="font-landing inline-flex items-center gap-2 border-2 border-[#0e0e0e] bg-[#c8f519] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e] sm:px-4 sm:py-2 sm:text-xs">
              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={3} />
              Sin local físico
            </span>
            <span className="hidden h-px w-10 bg-[#0e0e0e] sm:block" />
          </div>

          <h2 className="relative font-black uppercase leading-[0.9] tracking-tight text-[#0e0e0e] text-[clamp(2.4rem,6vw,4.5rem)]">
            <TextMotion when="view" variant="words">Coordiná la entrega</TextMotion>
            <span className="mt-1 block">
              <span className="box-decoration-clone inline bg-[#c8f519] px-2 text-[#0e0e0e]">
                Revisás y pagás
              </span>
            </span>
          </h2>

          <p className="font-landing relative mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0e0e0e]/50 sm:text-[11px]">
            02 puntos · Revisás antes de pagar
          </p>
          <EnergyRule className="mx-auto mt-4 w-32 text-[#0e0e0e]" />
        </div>

        <div className="mb-4 sm:mb-6">
          <ImportantRulesBentoGrid rules={IMPORTANT_RULES} />
        </div>

        <div className="flex justify-center">
          <OffsetGlowCTA
            size="lg"
            label="¿Dónde retiro mi producto?"
            onClick={() => navigate('/puntos-de-retiro')}
            className="text-sm"
          />
        </div>
      </div>
    </MotionReveal>
  );
};

export default PuntosRetiroSection;
