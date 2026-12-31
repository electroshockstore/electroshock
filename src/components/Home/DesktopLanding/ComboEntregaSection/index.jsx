import { useIsDesktop } from '../../../../hooks/useMediaQuery';
import MotionReveal from '../../../ui/MotionReveal';
import TextMotion from '../../../ui/TextMotion';
import EnergyRule from '../../../ui/EnergyRule';
import ConfiguradorCard from './ConfiguradorCard';
import PuntosRetiroCard from './PuntosRetiroCard';

const ComboEntregaSection = () => {
  const isDesktop = useIsDesktop();

  return (
    <section
      data-centerpiece="0.58"
    className="relative flex min-h-[calc(100svh-60px)] flex-col lg:min-h-[calc(100vh-104px)]"
  >
    <div className="mx-4 flex flex-1 flex-col pb-4 lg:mx-[72px] lg:py-10">
      <div className="relative hidden border-b border-[#9e9e9e] pb-6 lg:block">
        <div
          className="pointer-events-none absolute inset-0 z-0 grid grid-cols-4"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={i > 0 ? 'border-l border-[#9e9e9e]' : ''}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-1">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="hero-square" aria-hidden="true" />
              <span className="font-landing bg-[#f6f6f6]/95 px-3 py-1 text-[12px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]">
                Cómo funciona · Sin letra chica
              </span>
            </div>

            <h2 className="flex flex-wrap items-baseline gap-x-3 font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#0e0e0e] text-[clamp(2.3rem,4.2vw,3.8rem)]">
              <TextMotion when="view">Armá</TextMotion>
              <span className="inline-block bg-[#c8f519] px-2.5 py-0.5 shadow-[5px_5px_0_0_#0e0e0e]">
                <TextMotion when="view" variant="words" delay={70}>y retirá</TextMotion>
              </span>
            </h2>
            <EnergyRule className="w-40 text-[#0e0e0e]" />
          </div>

          <span className="font-landing text-[12px] font-black uppercase tracking-[0.18em] text-[#858585]">
            02 / El circuito
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 items-stretch gap-4 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_clamp(240px,22vw,460px)_minmax(0,1fr)] lg:gap-0">
        <MotionReveal
          animation="slide-right"
          replay
          disabled={!isDesktop}
          className="min-h-0 w-full motion-combo-card motion-combo-left lg:min-h-[520px]"
          duration={0.7}
        >
          <ConfiguradorCard />
        </MotionReveal>

        <div className="hidden lg:block" aria-hidden="true" />

        <MotionReveal
          animation="slide-left"
          replay
          className="hidden min-h-[520px] w-full motion-combo-card motion-combo-right lg:block"
          duration={0.7}
          delay={0.12}
        >
          <PuntosRetiroCard />
        </MotionReveal>
      </div>
      </div>
    </section>
  );
};

export default ComboEntregaSection;
