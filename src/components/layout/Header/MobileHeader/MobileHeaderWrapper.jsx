import { Suspense, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  const [searchSwapping, setSearchSwapping] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const reduceMotion = useReducedMotion();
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
    if (!reduceMotion) setSearchSwapping(true);
    setShowMobileSearch((open) => !open);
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
        <AnimatePresence initial={false} mode="wait">
          {!showMobileSearch ? (
            <motion.div
              key="mobile-nav"
              initial={reduceMotion ? false : { opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={reduceMotion ? { opacity: 0, height: 0 } : { opacity: 0, height: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: searchSwapping ? 'hidden' : 'visible' }}
              onAnimationComplete={() => setSearchSwapping(false)}
            >
              <MobileHeader 
                onGoHome={handleGoHome}
                onConditionsClick={onConditionsClick}
                onCategoryClick={handleCategoryModalToggle}
                onSearchClick={handleSearchToggle}
                forceCollapsed={forceCollapsed}
                collapsed={collapsed}
                compactOnly={compactOnly}
              />
            </motion.div>
          ) : (
            <motion.div
              key="mobile-search"
              initial={reduceMotion ? false : { opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={reduceMotion ? { opacity: 0, height: 0 } : { opacity: 0, height: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: searchSwapping ? 'hidden' : 'visible' }}
              onAnimationComplete={() => setSearchSwapping(false)}
            >
              <SearchBar isMobile tone="brutalist" onClose={handleSearchToggle} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default MobileHeaderWrapper;
