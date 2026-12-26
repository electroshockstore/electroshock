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

const MobileHeaderWrapper = ({ onGoHome, onConditionsClick, forceCollapsed = false, collapsed = false }) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const { selectedCategory, setSelectedCategory, setSearchQuery } = useFilter();
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (category) => {
    const targetPath = `/categoria/${getSlugFromCategory(category)}`;
    
    if (location.pathname === targetPath) {
      return;
    }
    
    setSelectedCategory(category);
    setSearchQuery('');
    navigate(targetPath);
    setShowCategoryModal(false);
  };

  const handleGoHome = () => {
    if (location.pathname === '/') {
      return;
    }
    navigate('/');
    onGoHome?.();
  };

  const handleSearchToggle = () => {
    setShowMobileSearch(!showMobileSearch);
  };

  const handleCategoryModalToggle = () => {
    setShowCategoryModal(!showCategoryModal);
  };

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
        {!showMobileSearch ? (
          <MobileHeader 
            onGoHome={handleGoHome}
            onConditionsClick={onConditionsClick}
            onCategoryClick={handleCategoryModalToggle}
            onSearchClick={handleSearchToggle}
            forceCollapsed={forceCollapsed}
            collapsed={collapsed}
          />
        ) : (
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <SearchBar isMobile tone="brutalist" onClose={handleSearchToggle} />
          </div>
        )}
      </div>
    </>
  );
};

export default MobileHeaderWrapper;
