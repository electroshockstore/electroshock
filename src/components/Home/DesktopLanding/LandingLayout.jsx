import PropTypes from 'prop-types';

import CircuitPattern from './CircuitPattern';
import LandingCenterpiece from './LandingCenterpiece';
import LandingNav from './LandingNav';
import SideRails from './SideRails';

const CIRCUIT_SCALE = 1.0;
const CIRCUIT_BASE_OPACITY = 0.24;
const CIRCUIT_ENERGY_OPACITY = 0.6;

const LandingLayout = ({
  motionOK,
  onCategoryClick,
  onBuilder,
  onConditionsClick,
  children,
}) => (
  <div className="landing-root relative overflow-x-clip">
    <CircuitPattern
      id="es-circuit-desktop"
      className="pointer-events-none absolute inset-0 -z-10"
      scale={CIRCUIT_SCALE}
      baseOpacity={CIRCUIT_BASE_OPACITY}
      energyOpacity={CIRCUIT_ENERGY_OPACITY}
    />

    <LandingCenterpiece />

    <LandingNav onCategoryChange={onCategoryClick} />

    <SideRails
      motionOK={motionOK}
      onCategoryClick={onCategoryClick}
      onBuilder={onBuilder}
      onConditionsClick={onConditionsClick}
    />

    <div className="relative" data-landing-sections>{children}</div>
  </div>
);

LandingLayout.propTypes = {
  motionOK: PropTypes.bool,
  onCategoryClick: PropTypes.func,
  onBuilder: PropTypes.func,
  onConditionsClick: PropTypes.func,
  children: PropTypes.node,
};

export default LandingLayout;
