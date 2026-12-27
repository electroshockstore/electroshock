import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Portal from '../../ui/Portal';
import SaleConditionsPanel from '../../ui/SaleConditionsPanel';

const ConditionsModal = ({ isOpen, onClose }) => {
  const reduceMotion = useReducedMotion();

  return (
    <Portal>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="conditions-backdrop"
            className="fixed inset-0 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-4"
            style={{ zIndex: 2147483647 }}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            onClick={onClose}
          >
            <motion.div
              key="conditions-panel"
              className="w-full max-w-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <SaleConditionsPanel onClose={onClose} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Portal>
  );
};

export default ConditionsModal;
