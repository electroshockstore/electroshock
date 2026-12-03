import { memo, useState } from 'react';
import { Shield, ChevronDown } from 'lucide-react';

const SecurityFeatures = memo(({ security }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="security-block-premium relative overflow-hidden">
      {/* Header clickeable */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 transition-all duration-[350ms] hover:bg-[#0e0e0e]/[0.03]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[3px_3px_0_0_rgba(14,14,14,0.3)]">
            <Shield className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
          </div>
          <h4 className="font-landing text-sm font-extrabold uppercase tracking-tight text-[#0e0e0e]">Seguridad verificada</h4>
        </div>

        <ChevronDown
          className={`h-5 w-5 text-[#0e0e0e] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          strokeWidth={2.5}
        />
      </button>

      {/* Contenido expandible */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-2.5 px-4 pb-4 pt-1">
          {security.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <div className="mt-1.5 h-2 w-2 flex-shrink-0 bg-[#0e0e0e]" />
              <span className="text-xs font-medium leading-relaxed text-[#0e0e0e]/75">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

SecurityFeatures.displayName = 'SecurityFeatures';

export default SecurityFeatures;
