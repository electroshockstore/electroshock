import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Portal from '../Portal';
import MainButton from './MainButton';
import ExpandedMenu from './ExpandedMenu';
import ConditionsModal from './ConditionsModal';
import FloatingParticles from './FloatingParticles';

import { useVisualViewport } from '../../../hooks/useVisualViewport';

const FloatingChatButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showConditionsModal, setShowConditionsModal] = useState(false);
  const [showButton] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const location = useLocation();
  const containerRef = useRef(null);

  useVisualViewport(containerRef, 24, 56, { side: 'left', sideOffset: 24 });

  const isPCBuilderPage = location.pathname.includes('/armatupc') || 
                          location.pathname.includes('/pc-builder');

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHint(true);
      setTimeout(() => setShowHint(false), 3000);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [isExpanded]);

  useEffect(() => {
    if (showConditionsModal) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [showConditionsModal]);

  if (isPCBuilderPage) return null;

  const toggleExpanded = () => setIsExpanded(!isExpanded);
  const closeMenu = () => setIsExpanded(false);
  const openConditionsModal = () => {
    setShowConditionsModal(true);
    setIsExpanded(false);
  };
  const closeConditionsModal = () => setShowConditionsModal(false);

  return (
    <>
      <ConditionsModal 
        isOpen={showConditionsModal}
        onClose={closeConditionsModal}
      />

      <Portal>
        {isExpanded && (
          <div
            className="fixed inset-0 bg-black/85 z-[99998] animate-in fade-in duration-300"
            onClick={closeMenu}
          />
        )}

        <div ref={containerRef} className={isPCBuilderPage ? 'floating-button-fixed-right' : 'floating-button-fixed'}>
          <div style={{ position: 'relative' }}>
            {isExpanded && (
              <ExpandedMenu 
                onWhatsAppClick={closeMenu}
                onConditionsClick={openConditionsModal}
              />
            )}

            <MainButton
              isExpanded={isExpanded}
              showButton={showButton}
              showHint={showHint}
              onClick={toggleExpanded}
            />

            {!isExpanded && showButton && <FloatingParticles />}
          </div>
        </div>
      </Portal>
    </>
  );
};

export default FloatingChatButton;
