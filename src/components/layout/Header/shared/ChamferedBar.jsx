import PropTypes from 'prop-types';

/**
 * Barra con esquinas inferiores recortadas en diagonal.
 *
 * El `clip-path` va en el MISMO elemento que pinta el fondo: el recorte
 * es real (transparente), no simulado con un triangulo pintado del color
 * del fondo. Asi el corte muestra el fondo real de la pagina en cualquier
 * contexto (desktop, mobile, otra seccion) sin parches grises.
 *
 * El borde inferior y las dos diagonales se dibujan como lineas SVG
 * sobre el borde del recorte.
 */
const ChamferedBar = ({
  children,
  chamfer = 28,
  className = '',
  surfaceClass = 'bg-[#e4e4e4]',
  borderColor = '#9e9e9e',
}) => (
  <div
    className={`${surfaceClass} ${className}`}
    style={{
      clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${chamfer}px), calc(100% - ${chamfer}px) 100%, ${chamfer}px 100%, 0 calc(100% - ${chamfer}px))`,
    }}
  >
    <div
      className="absolute bottom-0 h-px"
      style={{ left: chamfer, right: chamfer, backgroundColor: borderColor }}
      aria-hidden="true"
    />
    <svg
      className="pointer-events-none absolute bottom-0 left-0"
      width={chamfer}
      height={chamfer}
      viewBox={`0 0 ${chamfer} ${chamfer}`}
      aria-hidden="true"
    >
      <line x1="0" y1="0" x2={chamfer} y2={chamfer - 0.5} stroke={borderColor} strokeWidth="1" />
    </svg>
    <svg
      className="pointer-events-none absolute bottom-0 right-0"
      width={chamfer}
      height={chamfer}
      viewBox={`0 0 ${chamfer} ${chamfer}`}
      aria-hidden="true"
    >
      <line x1={chamfer} y1="0" x2="0" y2={chamfer - 0.5} stroke={borderColor} strokeWidth="1" />
    </svg>
    {children}
  </div>
);

ChamferedBar.propTypes = {
  children: PropTypes.node,
  chamfer: PropTypes.number,
  className: PropTypes.string,
  surfaceClass: PropTypes.string,
  borderColor: PropTypes.string,
};

export default ChamferedBar;
