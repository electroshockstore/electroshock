import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollEffect } from '../../../hooks/useScrollEffect';
import ConditionsModal from './ConditionsModal';

import MobileHeaderWrapper from './MobileHeader/MobileHeaderWrapper';
import DesktopHeader from './DesktopHeader';

const CHAMFER = 22; // corte en diagonal de las puntas inferiores (mobile)
const BORDER_COLOR = '#9e9e9e';

const Header = ({ onGoHome, className = '' }) => {
  const [showConditionsModal, setShowConditionsModal] = useState(false);
  const location = useLocation();
  const isScrolled = useScrollEffect(20);

  // Detectar si estamos en página de catálogo o PC Builder
  const isCatalogPage = location.pathname.includes('/catalogo') ||
                        location.pathname.includes('/categoria') ||
                        location.pathname.includes('/buscar') ||
                        location.pathname.includes('/producto') ||
                        location.pathname.includes('/puntos-de-retiro');
  const isPCBuilderPage = location.pathname.includes('/armatupc') ||
                          location.pathname.includes('/pc-builder');

  // En desktop el catálogo usa el shell claro del landing (CatalogNav
  // pinta su propio fondo): el header no impone fondo oscuro en sm+.
  // En mobile (<sm) el header es claro brutalista (#e4e4e4 + tinta).
  const useLandingShell = isCatalogPage || isPCBuilderPage;
  
  // Forzar estado oscuro en catálogo y PC Builder, o usar scroll en otras páginas
  const shouldBeScrolled = isCatalogPage || isPCBuilderPage || isScrolled;
  
  // En PC Builder el header es fijo (no sticky)
  const headerPosition = isPCBuilderPage ? 'relative' : 'sticky';

  return (
    <>
      <ConditionsModal 
        isOpen={showConditionsModal}
        onClose={() => setShowConditionsModal(false)}
      />

      <header 
        className={`
          ${headerPosition} top-0 z-50 w-full
          transition-all duration-300 ease-in-out
          ${useLandingShell
            ? 'sm:bg-transparent sm:border-transparent'
            : shouldBeScrolled
              ? 'sm:bg-cyber-bg sm:border-b sm:border-cyber-line'
              : 'sm:bg-transparent sm:border-transparent'
          }
          ${className}
        `}
      >
        {/* Shell mobile: superficie clara recortada en las puntas inferiores
            (clip-path real: el triángulo de la esquina queda transparente y
            deja ver el fondo de la página, sin "gris" colgando). Solo <sm. */}
        <div className="pointer-events-none absolute inset-0 sm:hidden" aria-hidden="true">
          <div
            className="absolute inset-0 bg-[#e4e4e4]"
            style={{
              clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${CHAMFER}px), calc(100% - ${CHAMFER}px) 100%, ${CHAMFER}px 100%, 0 calc(100% - ${CHAMFER}px))`,
            }}
          />
          <div
            className="absolute bottom-0 h-px"
            style={{ left: CHAMFER, right: CHAMFER, backgroundColor: BORDER_COLOR }}
          />
          <svg
            className="absolute bottom-0 left-0"
            width={CHAMFER}
            height={CHAMFER}
            viewBox={`0 0 ${CHAMFER} ${CHAMFER}`}
          >
            <line x1="0" y1="0" x2={CHAMFER} y2={CHAMFER - 0.5} stroke={BORDER_COLOR} strokeWidth="1" />
          </svg>
          <svg
            className="absolute bottom-0 right-0"
            width={CHAMFER}
            height={CHAMFER}
            viewBox={`0 0 ${CHAMFER} ${CHAMFER}`}
          >
            <line x1={CHAMFER} y1="0" x2="0" y2={CHAMFER - 0.5} stroke={BORDER_COLOR} strokeWidth="1" />
          </svg>
        </div>

        <div className={useLandingShell ? 'relative w-full px-4 py-3 sm:px-0 sm:py-0' : 'relative w-full px-4 sm:px-6 py-3 sm:py-4'}>
          {/* Mobile Header (en PC Builder arranca contraído: la pantalla
              necesita el espacio, como cuando se scrollea) */}
          <MobileHeaderWrapper 
            onGoHome={onGoHome}
            onConditionsClick={() => setShowConditionsModal(true)}
            forceCollapsed={isPCBuilderPage}
          />

          {/* Desktop Header */}
          <DesktopHeader 
            onGoHome={onGoHome}
            onConditionsClick={() => setShowConditionsModal(true)}
          />
        </div>
      </header>
    </>
  );
};

export default Header;
