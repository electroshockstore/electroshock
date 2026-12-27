import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Portal from './Portal';
import SaleConditionsPanel from './SaleConditionsPanel';

const ConditionsModal = ({ isOpen, onClose }) => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <Portal>
      <AnimatePresence>
        {isOpen && (
          <div
            key="conditions-modal"
            className="fixed inset-0 flex items-center justify-center p-3 sm:p-4"
            style={{ zIndex: 2147483647 }}
          >
            {/* Plain scrim: backdrop-filter on an opacity-animated layer flashes
                white/flickers on Android Chrome. This must look identical on
                Android and Safari. */}
            <motion.div
              key="conditions-backdrop"
              data-conditions-backdrop
              aria-hidden="true"
              className="absolute inset-0 touch-none bg-[#050508]/95"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              onClick={onClose}
            />
            <motion.div
              key="conditions-panel"
              className="relative w-full max-w-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <SaleConditionsPanel onClose={onClose} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Portal>
  );
};

export default ConditionsModal;
