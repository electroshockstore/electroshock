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
    {/* Fondo: pattern de circuito (detrás de todo el landing) */}
    <CircuitPattern
      id="es-circuit-desktop"
      className="pointer-events-none absolute inset-0 -z-10"
      scale={CIRCUIT_SCALE}
      baseOpacity={CIRCUIT_BASE_OPACITY}
      energyOpacity={CIRCUIT_ENERGY_OPACITY}
    />

    {/* Pieza central persistente (puño/rayo) — sigue el scroll */}
    <LandingCenterpiece />

    {/* Header sticky */}
    <LandingNav onCategoryChange={onCategoryClick} />

    {/* Sidebars laterales (sticky, siempre presentes) */}
    <SideRails
      motionOK={motionOK}
      onCategoryClick={onCategoryClick}
      onBuilder={onBuilder}
      onConditionsClick={onConditionsClick}
    />

    {/* Main: slot de secciones (cada una define sus dimensiones/divisores) */}
    <main className="relative">{children}</main>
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
