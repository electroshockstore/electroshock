import PropTypes from 'prop-types';
import FlashCountdown from '../../FlashSale/FlashCountdown';
import TextMotion from '../../../ui/TextMotion';
import EnergyRule from '../../../ui/EnergyRule';

/**
 * Titulo de la oferta + countdown en tiles.
 * El hueco `data-bolt-dock` es donde se ancla el rayo/puño del landing.
 */
const OfferHeading = ({ timeLeft }) => (
  <div className="w-full">
    <div className="flex items-center justify-between gap-2">
      <h2 className="text-[clamp(1.75rem,min(2.4vw,5vh),2.75rem)] font-black leading-[0.98] tracking-[-0.04em] text-black">
        <span className="block"><TextMotion when="view">Ofertas</TextMotion></span>
        <span className="block"><TextMotion when="view" delay={70}>relámpago</TextMotion></span>
      </h2>
      <div data-bolt-dock aria-hidden="true" className="h-16 w-14 shrink-0" />
    </div>
    <EnergyRule className="mt-2 w-24 text-[#0e0e0e]" />
    <div className="mt-3">
      <FlashCountdown timeLeft={timeLeft} />
    </div>
  </div>
);

OfferHeading.propTypes = {
  timeLeft: PropTypes.shape({
    days: PropTypes.number.isRequired,
    hours: PropTypes.number.isRequired,
    minutes: PropTypes.number.isRequired,
    seconds: PropTypes.number.isRequired,
  }).isRequired,
};

export default OfferHeading;
