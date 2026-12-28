import { Suspense, useState } from 'react';
import { useFilter } from '../../../../context/FilterContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { getSlugFromCategory } from '../../../../utils/slugify';
import { CATALOG_CATEGORIES as categories } from '../../../../constants/catalogCategories';
import SearchBar from '../SearchBar';
import MobileHeader from './index';
import { lazyWithRetry } from '../../../../utils/lazyWithRetry';

const CategoryModal = lazyWithRetry(
  () => import('../../../Catalog/CategoryFilter/CategoryModal')
);

const MobileHeaderWrapper = ({ onGoHome, onConditionsClick, forceCollapsed = false, collapsed = false, compactOnly = false }) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const { selectedCategory, setSelectedCategory, setSearchQuery } = useFilter();
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (category) => {
    const targetPath = `/categoria/${getSlugFromCategory(category)}`;
    if (location.pathname === targetPath) return;
    setSelectedCategory(category);
    setSearchQuery('');
    navigate(targetPath);
    setShowCategoryModal(false);
  };

  const handleGoHome = () => {
    if (location.pathname === '/') return;
    navigate('/');
    onGoHome?.();
  };

  const handleSearchToggle = () => setShowMobileSearch((open) => !open);

  return (
    <>
      {showCategoryModal && (
        <Suspense fallback={null}>
          <CategoryModal
            isOpen
            onClose={() => setShowCategoryModal(false)}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategoryClick}
          />
        </Suspense>
      )}

      <div className="sm:hidden">
        {showMobileSearch ? (
          <div key="search" className="mobile-header-swap">
            <SearchBar isMobile tone="brutalist" onClose={handleSearchToggle} />
          </div>
        ) : (
          <div className="mobile-header-swap">
            <MobileHeader
              onGoHome={handleGoHome}
              onConditionsClick={onConditionsClick}
              onCategoryClick={() => setShowCategoryModal(true)}
              onSearchClick={handleSearchToggle}
              forceCollapsed={forceCollapsed}
              collapsed={collapsed}
              compactOnly={compactOnly}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default MobileHeaderWrapper;
