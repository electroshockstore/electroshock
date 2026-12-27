import { Home } from 'lucide-react';
import BrandLockup from '../shared/BrandLockup';
import ActionButtons from './ActionButtons';
import CategoryButton from './CategoryButton';
import FeatureBadges from './FeatureBadges';

const MobileHeader = ({ onGoHome, onConditionsClick, onCategoryClick, onSearchClick, forceCollapsed = false, collapsed = false, compactOnly = false }) => {
  if (forceCollapsed) {
    return (
      <div className="flex items-stretch gap-2">
        <button type="button" onClick={onGoHome} aria-label="Volver al inicio" className="flex w-12 shrink-0 items-center justify-center border-2 border-[#0e0e0e] bg-[#c8f519] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]">
          <Home className="h-5 w-5" strokeWidth={2.75} />
        </button>
        <div className="min-w-0 flex-1"><CategoryButton onClick={onCategoryClick} compact /></div>
      </div>
    );
  }

  if (compactOnly) {
    return (
      <div className="mobile-header-versions relative w-full pointer-events-auto" data-collapsed="true">
        <CategoryButton onClick={onCategoryClick} compact />
      </div>
    );
  }

  return (
    <div className="mobile-header-versions relative" data-collapsed={collapsed}>
      {/* Both versions stay mounted. The expanded row reserves a stable height. */}
      <div className="mobile-header-expanded" aria-hidden={collapsed || undefined} inert={collapsed ? '' : undefined}>
        <div className="flex items-center justify-between pb-3">
          <BrandLockup onClick={onGoHome} size="sm" />
          <ActionButtons onSearchClick={onSearchClick} onNotificationsClick={onConditionsClick} />
        </div>
        <CategoryButton onClick={onCategoryClick} />
        <div className="pt-3"><FeatureBadges /></div>
      </div>
      <div className="mobile-header-compact absolute inset-x-0 top-0" aria-hidden={!collapsed} inert={!collapsed ? '' : undefined}>
        <CategoryButton onClick={onCategoryClick} compact />
      </div>
    </div>
  );
};

export default MobileHeader;
