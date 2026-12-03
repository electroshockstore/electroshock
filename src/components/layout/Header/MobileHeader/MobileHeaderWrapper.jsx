import { useState } from 'react';
import { useFilter } from '../../../../context/FilterContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { getSlugFromCategory } from '../../../../utils/slugify';
import { categories } from '../../../../data';
import CategoryModal from '../../../Catalog/CategoryFilter/CategoryModal';
import SearchBar from '../SearchBar';
import MobileHeader from './index';

const MobileHeaderWrapper = ({ onGoHome, onConditionsClick, forceCollapsed = false }) => {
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
    // La búsqueda anterior no aplica a la nueva categoría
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
      {/* Modal de categorías - Directo sin CategoryFilter (diseño original) */}
      <CategoryModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategoryClick}
      />

      {/* Header Mobile */}
      <div className="sm:hidden">
        {!showMobileSearch ? (
          <MobileHeader 
            onGoHome={handleGoHome}
            onConditionsClick={onConditionsClick}
            onCategoryClick={handleCategoryModalToggle}
            onSearchClick={handleSearchToggle}
            forceCollapsed={forceCollapsed}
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
