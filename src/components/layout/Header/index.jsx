import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollEffect } from '../../../hooks/useScrollEffect';
import { useScrollActivity } from '../../../hooks/useScrollActivity';
import ConditionsModal from './ConditionsModal';

import MobileHeaderWrapper from './MobileHeader/MobileHeaderWrapper';
import DesktopHeader from './DesktopHeader';
import ChamferedBar from './shared/ChamferedBar';

const Header = ({ onGoHome, className = '' }) => {
  const [showConditionsModal, setShowConditionsModal] = useState(false);
  const location = useLocation();
  const isScrolled = useScrollEffect(20);
  const scrolling = useScrollActivity(100);

  const isCatalogPage = location.pathname.includes('/catalogo') ||
                        location.pathname.includes('/categoria') ||
                        location.pathname.includes('/buscar') ||
                        location.pathname.includes('/producto') ||
                        location.pathname.includes('/puntos-de-retiro');
  const isPCBuilderPage = location.pathname.includes('/armatupc') ||
                          location.pathname.includes('/pc-builder');

  const useLandingShell = isCatalogPage || isPCBuilderPage;
  
  const shouldBeScrolled = isCatalogPage || isPCBuilderPage || isScrolled;
  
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
          ${scrolling && !isPCBuilderPage ? 'max-sm:!-translate-y-full max-sm:!opacity-0 max-sm:!pointer-events-none max-sm:focus-within:!translate-y-0 max-sm:focus-within:!opacity-100 max-sm:focus-within:!pointer-events-auto' : ''}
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
        <div className="pointer-events-none absolute inset-0 sm:hidden" aria-hidden="true">
          <ChamferedBar chamfer={22} className="absolute inset-0" />
        </div>

        <div className={useLandingShell ? 'relative w-full px-4 py-3 sm:px-0 sm:py-0' : 'relative w-full px-4 sm:px-6 py-3 sm:py-4'}>
          <MobileHeaderWrapper 
            onGoHome={onGoHome}
            onConditionsClick={() => setShowConditionsModal(true)}
            forceCollapsed={isPCBuilderPage}
          />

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
