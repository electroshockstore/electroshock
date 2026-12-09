import { X, FileText } from 'lucide-react';
import Portal from '../Portal';
import { saleConditions } from '../../../data/saleConditions';

const ConditionsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Portal>
      <div
        className="fixed inset-0 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md z-[2147483647] animate-in fade-in duration-200"
        onClick={onClose}
      >
        <div
          className="fcb-modal animate-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="fcb-modal-accent" />

          <button className="fcb-modal-close" onClick={onClose} aria-label="Cerrar modal">
            <X size={16} strokeWidth={2.5} />
          </button>

          <div className="fcb-modal-header">
            <div className="fcb-modal-icon">
              <FileText size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="fcb-modal-title">Condiciones de Venta</div>
              <div className="fcb-modal-subtitle">Información importante antes de comprar</div>
            </div>
          </div>

          <div className="fcb-modal-body">
            <div className="w-full max-h-[58vh] space-y-2.5 overflow-y-auto pr-1">
              <div className="rounded-xl border border-[#ff6d00]/30 bg-[#ff6d00]/10 px-3.5 py-2.5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#ffb37a]">
                  {saleConditions.eyebrow}
                </div>
                <p className="mt-1 text-sm text-white/80">{saleConditions.intro}</p>
              </div>

              {saleConditions.sections.map((section) => (
                <section
                  key={section.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
                >
                  <h4 className="flex items-start gap-2 text-xs font-black uppercase tracking-wide text-[#ffb37a]">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#ff6d00]" aria-hidden="true" />
                    {section.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {section.text}
                  </p>
                </section>
              ))}
            </div>
          </div>

          <div className="fcb-modal-footer">
            <button className="fcb-modal-btn" onClick={onClose}>
              Entendido
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default ConditionsModal;
