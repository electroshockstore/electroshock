import { Plus, Trash2 } from 'lucide-react';

/**
 * SlotCard - Tarjeta de componente individual (brutalista clara).
 */
const SlotCard = ({ category, component, isSelected, onClick, onRemove }) => {
  const isMultiple = Array.isArray(component) && component.length > 0;
  const displayComponent = isMultiple ? component[0] : component;
  const count = isMultiple ? component.length : 0;
  const filled = !!displayComponent;

  return (
    <div
      className={`relative overflow-hidden cursor-pointer transition-all duration-200 ${
        !filled 
          ? 'bg-[#f6f6f6] border-2 border-dashed border-[#0e0e0e]/40 hover:border-[#0e0e0e]' 
          : isSelected 
            ? 'border-2 border-[#0e0e0e] slot-card-selected-bg slot-card-selected-shadow hover:slot-card-selected-shadow-hover' 
            : 'bg-white border-2 border-[#0e0e0e] slot-card-filled-shadow hover:slot-card-filled-shadow-hover'
      } hover:-translate-y-0.5`}
      onClick={onClick}
    >
      <div className="flex items-center p-3 gap-3">
        
        {/* Image Container */}
        <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center relative overflow-hidden ${
          filled ? 'bg-white border-2 border-[#0e0e0e]' : 'bg-[#0e0e0e]/5 border-2 border-dashed border-[#0e0e0e]/40'
        }`}>
          {filled ? (
            <img
              src={displayComponent.images?.[0] || displayComponent.image}
              alt={displayComponent.name}
              className="w-9 h-9 object-contain"
              style={{ filter: isSelected ? 'brightness(1.1)' : 'none' }}
            />
          ) : (
            <span className="pcb-mono text-[10px] font-black tracking-[0.05em] text-[#0e0e0e]/45 text-center">
              {category.label}
            </span>
          )}

          {/* Count badge */}
          {isMultiple && count > 1 && (
            <div className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#c8f519] text-[#0e0e0e] text-[10px] font-black flex items-center justify-center border border-[#0e0e0e]">
              {count}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          {!filled ? (
            <>
              <p className="m-0 text-xs font-black uppercase tracking-tight text-[#0e0e0e]">
                {category.sublabel}
              </p>
              <p className="pcb-mono m-0 mt-[2px] text-[9px] text-[#0e0e0e]/50 font-black uppercase tracking-[0.12em]">
                {category.allowMultiple ? `Máx ×${category.maxCount}` : 'Vacío'}
              </p>
            </>
          ) : (
            <>
              <p className={`pcb-mono m-0 text-[9px] font-black tracking-[0.14em] uppercase ${
                isSelected ? 'text-[#c8f519]/80' : 'text-[#0e0e0e]/50'
              }`}>
                {category.label}{isMultiple && count > 1 ? ` ×${count}` : ''}
              </p>
              <p className={`m-0 mt-[3px] text-xs font-bold truncate tracking-tight leading-tight ${
                isSelected ? 'text-white' : 'text-[#0e0e0e]'
              }`}>
                {displayComponent.name}
              </p>
              <p className={`m-0 mt-[3px] text-sm font-black tracking-tight ${
                isSelected ? 'text-[#c8f519]' : 'text-[#0e0e0e]'
              }`}>
                ${(displayComponent.price * (isMultiple ? count : 1)).toLocaleString('es-AR')}
              </p>
            </>
          )}
        </div>

        {/* Action Button */}
        {!filled ? (
          <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center transition-all duration-200 bg-[#c8f519] border-2 border-[#0e0e0e]">
            <Plus size={16} strokeWidth={2.5} className="text-[#0e0e0e]" />
          </div>
        ) : (
          <button
            onClick={e => { e.stopPropagation(); onRemove(); }}
            className="w-8 h-8 flex-shrink-0 flex items-center justify-center transition-all duration-200 border-none cursor-pointer bg-red-50 hover:bg-red-200 hover:scale-110 hover:rotate-[5deg]"
          >
            <Trash2 size={14} color="#EF4444" strokeWidth={2.5} />
          </button>
        )}
      </div>

      {/* Selected indicator line */}
      {isSelected && (
        <div className="absolute bottom-0 left-0 right-0 h-[3px] slot-indicator-gradient" />
      )}
    </div>
  );
};

export default SlotCard;
