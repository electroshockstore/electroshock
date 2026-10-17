import { motion, useReducedMotion } from 'framer-motion';
import { Home } from 'lucide-react';
import BrandLockup from '../shared/BrandLockup';
import ActionButtons from './ActionButtons';
import CategoryButton from './CategoryButton';
import FeatureBadges from './FeatureBadges';
import useCollapseOnScroll from './useCollapseOnScroll';

/**
 * Fila colapsable del header mobile.
 *
 * Usa framer-motion animando `height: auto ↔ 0` + opacidad: framer mide el
 * alto real y lo interpola en cada frame, así el encogido/expansión queda
 * fluido (animar max-height o grid-rows producía saltos/layout brusco).
 */
const CollapseRow = ({ open, children }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              height: { duration: 0.42, ease: [0.32, 0.72, 0, 1] },
              opacity: { duration: open ? 0.3 : 0.16, ease: 'easeOut' },
            }
      }
      style={{ overflow: 'hidden' }}
      // El recorte es necesario para animar la altura, pero con padding
      // negativo se amplía el área de recorte en horizontal para no cortar
      // la sombra dura de los botones ni el badge de notificaciones.
      className={`-mx-2 px-2 ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {children}
    </motion.div>
  );
};

/**
 * Header mobile inteligente: al bajar esconde logo/acciones y badges para
 * ganar espacio, dejando siempre visible el botón de categorías (compacto).
 * Al subir o volver arriba, se restaura.
 */
const MobileHeader = ({ onGoHome, onConditionsClick, onCategoryClick, onSearchClick, forceCollapsed = false }) => {
  const collapsed = useCollapseOnScroll(140, 4, forceCollapsed);

  return (
    <div className="flex flex-col">
      {/* Primera fila: Logo + Botones (colapsable) */}
      <CollapseRow open={!collapsed}>
        <div className="flex items-center justify-between pb-3">
          <BrandLockup onClick={onGoHome} size="sm" />
          <ActionButtons
            onSearchClick={onSearchClick}
            onNotificationsClick={onConditionsClick}
          />
        </div>
      </CollapseRow>

      {/* Botón de Explorar Categorías (siempre visible, compacto al colapsar).
          Con contraído forzado (PC Builder) suma botón de inicio: sin él
          no hay forma de salir de la pantalla en mobile. */}
      {forceCollapsed ? (
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Volver al inicio"
            className="flex w-12 shrink-0 items-center justify-center self-stretch border-2 border-[#0e0e0e] bg-[#c8f519] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            <Home className="h-5 w-5" strokeWidth={2.75} />
          </button>
          <div className="min-w-0 flex-1">
            <CategoryButton onClick={onCategoryClick} compact />
          </div>
        </div>
      ) : (
        <CategoryButton onClick={onCategoryClick} compact={collapsed} />
      )}

      {/* Badges de características (colapsables) */}
      <CollapseRow open={!collapsed}>
        <div className="pt-3">
          <FeatureBadges />
        </div>
      </CollapseRow>
    </div>
  );
};

export default MobileHeader;
