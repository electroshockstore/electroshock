import { ShieldAlert } from 'lucide-react';
import EnergyRule from '../ui/EnergyRule';
import { saleConditions } from '../../data/saleConditions';

const ConditionsHero = () => (
  <header className="relative">
    <div className="mb-5 hidden items-center gap-3 lg:flex" aria-hidden="true">
      <span className="hero-square" />
      <span className="font-landing text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
        Información / Condiciones de venta
      </span>
      <EnergyRule className="min-w-0 flex-1 text-[#0e0e0e]" />
      <span className="font-landing text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
        Leé antes de comprar
      </span>
    </div>

    <div className="grid gap-5 lg:grid-cols-2">
      <div>
        <span className="inline-flex items-center gap-1.5 border-2 border-[#0e0e0e] bg-[#c8f519] px-2.5 py-1 font-landing text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]">
          <ShieldAlert className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          {saleConditions.eyebrow}
        </span>
        <h2
          className="mt-4 font-sans font-black uppercase leading-none tracking-tighter text-[#0e0e0e]"
          style={{ fontSize: 'clamp(2.75rem, 7vw, 5.5rem)' }}
        >
          Condiciones{' '}
          <span className="inline-block border-2 border-[#0e0e0e] bg-[#c8f519] px-2 pb-0.5 shadow-[5px_5px_0_0_#0e0e0e]">
            de venta
          </span>
        </h2>
      </div>

      <p className="max-w-md text-base font-medium leading-relaxed text-gray-700 lg:text-lg">
        {saleConditions.intro}
      </p>
    </div>
  </header>
);

export default ConditionsHero;
