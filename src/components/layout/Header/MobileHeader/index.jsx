import { Home } from 'lucide-react';
import BrandLockup from '../shared/BrandLockup';
import ActionButtons from './ActionButtons';
import CategoryButton from './CategoryButton';
import FeatureBadges from './FeatureBadges';

const MobileHeader = ({ onGoHome, onConditionsClick, onCategoryClick, onSearchClick, forceCollapsed = false }) => {
  return (
    <div className="flex flex-col">
      {!forceCollapsed && (
        <div className="flex items-center justify-between pb-3">
          <BrandLockup onClick={onGoHome} size="sm" />
          <ActionButtons
            onSearchClick={onSearchClick}
            onNotificationsClick={onConditionsClick}
          />
        </div>
      )}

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
        <CategoryButton onClick={onCategoryClick} />
      )}

      {!forceCollapsed && (
        <div className="pt-3">
          <FeatureBadges />
        </div>
      )}
    </div>
  );
};

export default MobileHeader;
