import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Portal from '../Portal';
import MainButton from './MainButton';
import ExpandedMenu from './ExpandedMenu';
import ConditionsModal from '../LazyConditionsModal';
import FloatingParticles from './FloatingParticles';

import { useVisualViewport } from '../../../hooks/useVisualViewport';
import { useScrollActivity } from '../../../hooks/useScrollActivity';

const FloatingChatButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showConditionsModal, setShowConditionsModal] = useState(false);
  const scrolling = useScrollActivity();
  const showButton = !scrolling || isExpanded || showConditionsModal;
  const [showHint, setShowHint] = useState(false);
  const location = useLocation();
  const containerRef = useRef(null);

  useVisualViewport(containerRef, 24, 56, { side: 'left', sideOffset: 24 });

  const isPCBuilderPage = location.pathname.includes('/armatupc') || 
                          location.pathname.includes('/pc-builder');

  useEffect(() => {
    let hintEnd;
    const timer = setTimeout(() => {
      setShowHint(true);
      hintEnd = setTimeout(() => setShowHint(false), 3000);
    }, 1500);
    return () => {
      clearTimeout(timer);
      clearTimeout(hintEnd);
    };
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

        <div ref={containerRef} className={`floating-button-fixed transition-opacity duration-200 motion-reduce:transition-none ${showButton ? 'opacity-100' : 'pointer-events-none opacity-0'}`} inert={!showButton ? '' : undefined}>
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
