import PropTypes from 'prop-types';
import SaleCountdown from '../../FlashSale/SaleCountdown';
import TextMotion from '../../../ui/TextMotion';
import EnergyRule from '../../../ui/EnergyRule';
import TechBarcode from '../TechBarcode';

/**
 * Titulo de la oferta + countdown en tiles.
 * El hueco `data-bolt-dock` es donde se ancla el rayo/puño del landing.
 */
const OfferHeading = ({ targetMs, durationMs, onExpired }) => (
  <div className="w-full">
    <div className="mb-2 flex items-center gap-2">
      <span className="hero-square" aria-hidden="true" />
      <span className="font-landing bg-[#f6f6f6]/95 px-2 py-1 text-[10px] font-black uppercase leading-none tracking-[0.14em] text-[#0e0e0e]">
        Oferta activa
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
      <TechBarcode className="h-3 w-10" />
      <span className="landing-pixel text-[10px] leading-none text-[#0e0e0e]">ES·03</span>
    </div>

    <div className="flex items-end justify-between gap-2">
      <h2 className="text-[clamp(1.75rem,min(2.4vw,5vh),2.75rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#0e0e0e]">
        <span className="block"><TextMotion when="view">Ofertas</TextMotion></span>
        <span className="relative mt-1.5 inline-block bg-[#c8f519] px-2.5 py-0.5 shadow-[5px_5px_0_0_#0e0e0e]">
          <TextMotion when="view" delay={70}>relámpago</TextMotion>
        </span>
      </h2>
      <div data-bolt-dock aria-hidden="true" className="h-16 w-14 shrink-0" />
    </div>

    <div className="mt-3 flex items-center gap-2">
      <EnergyRule className="w-24 text-[#0e0e0e]" />
      <span className="font-landing text-[9px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
        Tiempo real
      </span>
    </div>

    <div className="mt-3">
      <SaleCountdown targetMs={targetMs} durationMs={durationMs} onExpired={onExpired} />
    </div>
  </div>
);

OfferHeading.propTypes = {
  targetMs: PropTypes.number.isRequired,
  durationMs: PropTypes.number,
  onExpired: PropTypes.func,
};

export default OfferHeading;
