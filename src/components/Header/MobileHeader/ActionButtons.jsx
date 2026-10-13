import { Bell, Search } from 'lucide-react';

const ActionButtons = ({ onSearchClick, onNotificationsClick }) => {
  return (
    <div className="flex items-center gap-2">
      {/* Botón de Búsqueda */}
      <button
        onClick={onSearchClick}
        className="relative p-2.5 bg-[#f6f6f6] rounded-none transition-all duration-200 border-[2px] border-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        aria-label="Buscar"
      >
        <Search className="h-5 w-5 text-[#0e0e0e]" strokeWidth={2.5} />
      </button>

      {/* Botón de Notificaciones */}
      <button
        onClick={onNotificationsClick}
        className="relative p-2.5 bg-[#f6f6f6] rounded-none transition-all duration-200 border-[2px] border-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        aria-label="Notificaciones"
      >
        {/* Badge lima */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#c8f519] rounded-none flex items-center justify-center border-2 border-[#0e0e0e]">
          <span className="text-[9px] font-black text-[#0e0e0e]">1</span>
        </div>
        <Bell className="h-5 w-5 text-[#0e0e0e]" strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default ActionButtons;
