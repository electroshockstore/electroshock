import { memo, useEffect, useState } from 'react';
import { useIsIOS } from '../../hooks/useDevice';
import { getModalStyles, getBackdropStyles } from '../../constants/platform';
import { useLockAppScroll } from '../../context/ScrollContext';
import Portal from './Portal';

const PlatformModal = memo(({ 
  isOpen, 
  onClose, 
  children, 
  className = '',
  style = {},
  showBackdrop = true,
  backdropClassName = ''
}) => {
  const isIOS = useIsIOS();
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useLockAppScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      if (isIOS) {
        setViewportHeight(window.innerHeight);
      }
      
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      };
    }
  }, [isOpen, isIOS]);

  useEffect(() => {
    if (!isOpen || !isIOS) return;
    
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, isIOS]);

  if (!isOpen) return null;

  const modalStyles = getModalStyles(isIOS);
  const backdropStyles = getBackdropStyles(isIOS);

  const backdropPositionStyles = isIOS ? {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    minHeight: viewportHeight,
    height: 'auto'
  } : {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  };

  const modalPositionStyles = isIOS ? {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    minHeight: viewportHeight,
    height: 'auto'
  } : {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  };

  return (
    <Portal>
      {showBackdrop && (
        <div
          className={`bg-black/60 transition-opacity duration-300 ${backdropClassName}`}
          style={{
            ...backdropStyles,
            ...backdropPositionStyles
          }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className={`flex items-center justify-center p-3 sm:p-4 pointer-events-none ${className}`}
        style={{ 
          ...modalStyles, 
          ...style,
          ...modalPositionStyles
        }}
        role="dialog"
        aria-modal="true"
      >
        <div className="pointer-events-auto">
          {children}
        </div>
      </div>
    </Portal>
  );
});

PlatformModal.displayName = 'PlatformModal';

export default PlatformModal;
