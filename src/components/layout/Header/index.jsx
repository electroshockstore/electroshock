import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollEffect } from '../../../hooks/useScrollEffect';
import ConditionsModal from '../../ui/LazyConditionsModal';

import MobileHeaderWrapper from './MobileHeader/MobileHeaderWrapper';
import DesktopHeader from './DesktopHeader';
import ChamferedBar from './shared/ChamferedBar';
import useCollapseOnScroll from './MobileHeader/useCollapseOnScroll';
import { useScrollActivity } from '../../../hooks/useScrollActivity';
import './MobileHeader/mobileHeader.css';

const Header = ({ onGoHome, className = '' }) => {
  const [showConditionsModal, setShowConditionsModal] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const isScrolled = useScrollEffect(20);

  const isCatalogPage = location.pathname.includes('/catalogo') ||
                        location.pathname.includes('/categoria') ||
                        location.pathname.includes('/buscar') ||
                        location.pathname.includes('/producto') ||
                        location.pathname.includes('/puntos-de-retiro');
  const isPCBuilderPage = location.pathname.includes('/armatupc') ||
                          location.pathname.includes('/pc-builder');
  const isCatalogListingPage =
    /^\/categoria\/[^/]+\/?$/.test(location.pathname) ||
    location.pathname.startsWith('/buscar') ||
    location.pathname.startsWith('/catalogo');
  const isProductDetailPage =
    location.pathname.startsWith('/producto/') ||
    /^\/categoria\/[^/]+\/[^/]+/.test(location.pathname);
  const mobileCompactHeader = isProductDetailPage;

  const useLandingShell = isCatalogPage || isPCBuilderPage;
  
  const shouldBeScrolled = isCatalogPage || isPCBuilderPage || isScrolled;
  
  // Keep the mobile header in normal flow. Changing sticky geometry during
  // momentum scrolling can interrupt WebKit's scroll position.
  const { collapsed, hidden } = useCollapseOnScroll(140, 4, isPCBuilderPage || mobileCompactHeader, headerRef);
  const mobileScrolling = useScrollActivity();
  const compactMobile = collapsed && !isPCBuilderPage;
  const hideMobileHeader = mobileCompactHeader
    ? mobileScrolling
    : hidden && !isPCBuilderPage;
  const headerPosition = isPCBuilderPage ? 'relative' : 'sticky';

  return (
    <>
      <ConditionsModal 
        isOpen={showConditionsModal}
        onClose={() => setShowConditionsModal(false)}
      />

      <header
        ref={headerRef}
        data-mobile-compact={compactMobile}
        data-mobile-scrolling={hideMobileHeader ? 'true' : undefined}
        data-mobile-surface={isCatalogListingPage ? 'catalog' : undefined}
        data-scrolled={mobileCompactHeader && isScrolled ? 'true' : undefined}
        className={`
          mobile-header-shell
          ${mobileCompactHeader ? 'mobile-header-compact-only' : ''}
          ${headerPosition} top-0 z-50 w-full
          ${compactMobile ? 'max-sm:pointer-events-none' : ''}
          sm:transition-colors sm:duration-300 sm:ease-in-out
          ${useLandingShell
            ? 'sm:bg-transparent sm:border-transparent'
            : shouldBeScrolled
              ? 'sm:bg-cyber-bg sm:border-b sm:border-cyber-line'
              : 'sm:bg-transparent sm:border-transparent'
          }
          ${className}
        `}
      >
        {!mobileCompactHeader && (
          <div className="mobile-header-backdrop pointer-events-none absolute inset-0 sm:hidden" aria-hidden="true">
            <ChamferedBar chamfer={22} className="absolute inset-0" />
          </div>
        )}
        {!isPCBuilderPage && (
          <div className="mobile-header-compact-backdrop pointer-events-none absolute inset-x-0 top-0 h-[76px] sm:hidden" aria-hidden="true">
            <ChamferedBar chamfer={22} className="absolute inset-0" />
          </div>
        )}

        <div
          className={
            mobileCompactHeader
              ? 'relative flex min-h-[76px] w-full flex-col justify-center px-4 sm:px-0 sm:py-0'
              : useLandingShell
                ? 'relative w-full px-4 py-3 sm:px-0 sm:py-0'
                : 'relative w-full px-4 sm:px-6 py-3 sm:py-4'
          }
        >
          <MobileHeaderWrapper 
            onGoHome={onGoHome}
            onConditionsClick={() => setShowConditionsModal(true)}
            forceCollapsed={isPCBuilderPage}
            collapsed={compactMobile}
            compactOnly={mobileCompactHeader}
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
