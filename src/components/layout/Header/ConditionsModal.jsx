import Portal from '../../ui/Portal';
import SaleConditionsPanel from '../../ui/SaleConditionsPanel';

const ConditionsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Portal>
      <div
        className="fixed inset-0 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md animate-fadeIn sm:p-4"
        style={{ zIndex: 2147483647 }}
        onClick={onClose}
      >
        <SaleConditionsPanel onClose={onClose} />
      </div>
    </Portal>
  );
};

export default ConditionsModal;
