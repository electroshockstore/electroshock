import { Zap } from 'lucide-react';
import WattMeter from './WattMeter';
import ComboWhatsAppButton from './ComboWhatsAppButton';
import { CATEGORIES } from './constants';

/**
 * SidebarHeader - Cabecera del sidebar con estadísticas
 * Panel tinta brutalista (barra lima + chips) en mobile y desktop.
 */
const SidebarHeader = ({ 
  selectedCount, 
  totalPrice, 
  totalWattage, 
  percentage, 
  wattColor,
  pcBuild,
  getComponent,
  selectedCategory,
  onCategoryChange 
}) => {
  return (
    <div className="flex-shrink-0 bg-[#0e0e0e] p-5 pb-[18px] relative overflow-hidden border-b-[3px] border-[#0e0e0e]">
      {/* Decorative grid */}
<div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px]" />

      {/* Decorative circle */}
      <div className="absolute -top-10 -right-10 w-[140px] h-[140px] rounded-full mesh-blob-blue-subtle" />

      {/* Filete lima */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#c8f519]" />

      {/* Title row */}
      <div className="relative flex items-start justify-between mb-[18px]">
        <div>
          <div className="flex items-center gap-[7px] mb-1">
            <div 
className={`w-2 h-2 ${selectedCount > 0 ? 'bg-[#c8f519] animate-pulse-dot' : 'bg-white/25'}`}
            />
            <span className="pcb-mono text-[9px] font-black tracking-[0.18em] text-[#c8f519]/80 uppercase">
              PC Builder
            </span>
          </div>
          <h2 className="m-0 text-[26px] font-black text-white tracking-tighter leading-none uppercase">
            Mi Combo
          </h2>
        </div>

        {/* Slots counter */}
        <div className="text-right">
          <div className="pcb-mono text-[32px] font-black text-white leading-none tracking-tighter">
            {String(selectedCount).padStart(2, '0')}
            <span className="text-sm text-[#c8f519]/60 font-bold">
              /08
            </span>
          </div>
          <p className="pcb-mono mt-[3px] text-[9px] text-white/40 tracking-wider font-black uppercase">
            Slots activos
          </p>
        </div>
      </div>

      {/* Progress bar — segmented */}
      <div className="flex gap-[3px] mb-4">
        {CATEGORIES.map((cat) => {
          const comp = getComponent(cat.buildKey);
          const active = comp && (Array.isArray(comp) ? comp.length > 0 : true);
          
          return (
            <div
              key={cat.key}
              onClick={() => onCategoryChange(cat.key)}
              className={`flex-1 h-1.5 cursor-pointer transition-all duration-300 ${
                active 
                  ? 'progress-segment-active' 
                  : selectedCategory === cat.key 
                    ? 'bg-white/40' 
                    : 'bg-white/12'
              }`}
            />
          );
        })}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-[10px] mb-3">
        {/* Wattage */}
        <div className="bg-white/5 p-[10px_12px] border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="pcb-mono text-[9px] text-white/50 tracking-[0.05em] font-bold uppercase">
              Watts
            </span>
            <Zap size={9} color={wattColor} fill={wattColor} />
          </div>
          <WattMeter totalWattage={totalWattage} percentage={percentage} />
          <p 
            className="m-0 mt-[6px] text-base font-black text-white tracking-tight"
            style={{ color: wattColor }}
          >
            {totalWattage}
            <span className="text-[10px] font-semibold text-white/40">
              W
            </span>
          </p>
        </div>

        {/* Price */}
        <div className="bg-[#c8f519] p-[10px_12px] border border-[#c8f519]">
          <div className="flex items-center justify-between mb-1">
            <span className="pcb-mono text-[9px] text-[#0e0e0e]/60 tracking-[0.05em] font-black uppercase">
              Total ARS
            </span>
          </div>
          <p className="m-0 mt-1 text-[9px] text-[#0e0e0e]/60 font-bold">
            invertido
          </p>
          <p 
            className="m-0 mt-[2px] font-black text-[#0e0e0e] tracking-tight"
            style={{
              fontSize: totalPrice >= 10000000 ? 13 : totalPrice >= 1000000 ? 15 : 18,
              lineHeight: 1.1,
            }}
          >
            ${totalPrice > 0 ? totalPrice.toLocaleString('es-AR') : '—'}
          </p>
        </div>
      </div>

      {/* WhatsApp Button */}
      <ComboWhatsAppButton 
        selectedCount={selectedCount}
        pcBuild={pcBuild}
        totalPrice={totalPrice}
      />
    </div>
  );
};

export default SidebarHeader;
