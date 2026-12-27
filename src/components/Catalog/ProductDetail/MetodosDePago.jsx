import { Banknote, Check, Landmark, Zap } from 'lucide-react';
import TextMotion from '../../ui/TextMotion';
import MotionReveal from '../../ui/MotionReveal';
import EnergyRule from '../../ui/EnergyRule';

const PAYMENT_METHODS = [
  {
    id: 'efectivo',
    icon: Banknote,
    title: 'Efectivo',
    description: 'En el momento',
    image: '/images/cash_tiny.webp',
    index: 'PAGO / 01',
  },
  {
    id: 'transferencia',
    icon: Landmark,
    title: 'Transferencia',
    description: 'Mayores a $100.000',
    image: '/images/transfer_tiny.webp',
    index: 'PAGO / 02',
  },
];

const MetodosDePago = () => {
  return (
    <MotionReveal animation="slide-up" duration={0.55} className="relative border-[3px] border-[#0e0e0e] bg-white p-4 sm:p-6">
      <div className="relative">
        <div className="relative mb-6 overflow-hidden text-center sm:mb-8">
          <span
            aria-hidden="true"
            className="scroll-drift-soft pointer-events-none absolute -right-2 top-0 select-none font-black leading-none text-[#0e0e0e]/[0.05] text-[clamp(4rem,12vw,8rem)]"
            style={{ fontFamily: "'Bebas Neue','Arial Black',sans-serif" }}
          >
            01
          </span>

          <div className="relative mb-4 flex items-center justify-center gap-3 sm:mb-5">
            <span className="hidden h-px w-10 bg-[#0e0e0e] sm:block" />
            <span className="font-landing inline-flex items-center gap-2 border-2 border-[#0e0e0e] bg-[#c8f519] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e] sm:px-4 sm:py-2 sm:text-xs">
              <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={3} fill="currentColor" />
              Métodos de Pago
            </span>
            <span className="hidden h-px w-10 bg-[#0e0e0e] sm:block" />
          </div>

          <h2 className="relative font-black uppercase leading-[0.9] tracking-tight text-[#0e0e0e] text-[clamp(2.4rem,6vw,4.5rem)]">
            <TextMotion when="view" variant="words">Opciones de Pago</TextMotion>
            <span className="mt-1 block">
              <span className="box-decoration-clone inline bg-[#c8f519] px-2 text-[#0e0e0e]">
                Seguros y Confiables
              </span>
            </span>
          </h2>

          <p className="font-landing relative mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0e0e0e]/50 sm:text-[11px]">
            02 métodos · Sin anticipos
          </p>
          <EnergyRule className="mx-auto mt-4 w-32 text-[#0e0e0e]" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {PAYMENT_METHODS.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.id}
                className="group relative border-[3px] border-[#0e0e0e] bg-white shadow-[6px_6px_0_0_#0e0e0e] transition-shadow duration-200 hover:shadow-[8px_8px_0_0_#0e0e0e]"
              >
                <div className="flex items-stretch justify-between border-b-[3px] border-[#0e0e0e] bg-[#0e0e0e]">
                  <span className="font-landing inline-flex items-center gap-2 bg-[#c8f519] px-3 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors duration-200 group-hover:bg-[#0e0e0e] group-hover:text-[#c8f519] sm:px-4 sm:py-2.5 sm:text-xs">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={3} />
                    {method.title}
                  </span>

                  <span className="font-landing inline-flex items-center px-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#c8f519] sm:px-4 sm:text-[11px]">
                    {method.index}
                  </span>
                </div>

                <div className="relative aspect-[16/8] overflow-hidden bg-[#eaeaea]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        'linear-gradient(#0e0e0e14 1px, transparent 1px), linear-gradient(90deg, #0e0e0e14 1px, transparent 1px)',
                      backgroundSize: '22px 22px',
                    }}
                  />

                  <img
                    src={method.image}
                    alt={method.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 border-t-[3px] border-[#0e0e0e] px-4 py-3 sm:px-5 sm:py-3.5">
                  <p className="font-landing text-[12px] font-black uppercase tracking-[0.08em] text-[#0e0e0e] sm:text-[14px]">
                    {method.description}
                  </p>

                  <Check className="h-4 w-4 shrink-0 text-[#0e0e0e]" strokeWidth={3} aria-hidden="true" />
                </div>

                <span
                  aria-hidden="true"
                  className="block h-[5px] w-full origin-left bg-[#c8f519]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </MotionReveal>
  );
};

export default MetodosDePago;
