import { X, FileText } from 'lucide-react';
import Portal from '../../ui/Portal';
import OffsetGlowCTA from '../../ui/OffsetGlowCTA';
import { useEffect } from 'react';
import { saleConditions } from '../../../data/saleConditions';

const ConditionsModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      
      return () => {
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Portal>
      <div
        className="fixed inset-0 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
        style={{ zIndex: 2147483647 }}
        onClick={onClose}
      >
      <div
className="relative bg-cyber-surface rounded-3xl shadow-2xl max-w-2xl w-full border border-cyber-line overflow-hidden animate-modal-enter motion-reduce:animate-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-cyber-surface hover:bg-white/10 rounded-full p-2 transition-all duration-200 hover:scale-110 border border-cyber-line"
        >
          <X className="w-5 h-5 text-white" strokeWidth={2.5} />
        </button>

        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-cyber-surface p-3 rounded-xl border border-cyber-line">
              <FileText className="w-6 h-6 text-cyber-lime" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Condiciones de Venta</h3>
              <p className="text-sm text-gray-400">Información importante</p>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          <div className="max-h-[58vh] space-y-3 overflow-y-auto pr-1 sm:max-h-[62vh]">
            <div className="border border-cyber-lime/40 bg-cyber-lime/10 px-4 py-3">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-cyber-lime">
                {saleConditions.eyebrow}
              </p>
              <p className="mt-1 text-sm font-medium text-gray-200">
                {saleConditions.intro}
              </p>
            </div>

            {saleConditions.sections.map((section) => (
              <section
                key={section.title}
                className="rounded-xl border border-cyber-line bg-white/[0.03] p-4"
              >
                <h4 className="flex items-start gap-2 text-sm font-black uppercase tracking-wide text-cyber-lime">
                  <span className="mt-1 h-2 w-2 shrink-0 bg-cyber-lime" aria-hidden="true" />
                  {section.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {section.text}
                </p>
              </section>
            ))}
          </div>
        </div>

        <div className="px-6 pb-6 flex justify-center">
          <OffsetGlowCTA label="Entendido" onClick={onClose} className="text-sm" />
        </div>
      </div>
      </div>
    </Portal>
  );
};

export default ConditionsModal;
