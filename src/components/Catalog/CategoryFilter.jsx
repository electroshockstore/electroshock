import { Suspense, useState, useRef, useEffect } from 'react';
import { CATALOG_CATEGORIES as categories } from '../../constants/catalogCategories';
import MobileDropdown from './CategoryFilter/MobileDropdown';
import DesktopCarousel from './CategoryFilter/DesktopCarousel';
import { lazyWithRetry } from '../../utils/lazyWithRetry';

const CategoryModal = lazyWithRetry(() => import('./CategoryFilter/CategoryModal'));

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const dropdownRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    if (!scrollEl) return undefined;

    let frame = 0;
    const checkScroll = () => {
      frame = 0;
      const { scrollLeft, scrollWidth, clientWidth } = scrollEl;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    };
    const scheduleScrollCheck = () => {
      if (frame) return;
      frame = requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener('resize', scheduleScrollCheck, { passive: true });
    scrollEl.addEventListener('scroll', scheduleScrollCheck, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', scheduleScrollCheck);
      scrollEl.removeEventListener('scroll', scheduleScrollCheck);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategorySelect = (category) => {
    setIsOpen(false);
    onCategoryChange(category);
  };

  return (
    <>
      {isOpen && (
        <Suspense fallback={null}>
          <CategoryModal
            isOpen
            onClose={() => setIsOpen(false)}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
          />
        </Suspense>
      )}

      <div className="relative group z-20 w-full category-filter">
        <div className="category-glow-outer absolute -inset-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full -z-10 opacity-30 blur-[24px]" />
        <div className="category-glow-inner absolute -inset-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full -z-10 opacity-25 blur-2xl" />

        <div className="relative rounded-full overflow-hidden p-[3px] animate-border-rotate">
          <div className="relative bg-white rounded-full z-10">
            <MobileDropdown
              isOpen={isOpen}
              selectedCategory={selectedCategory}
              onClick={() => setIsOpen(!isOpen)}
              dropdownRef={dropdownRef}
            />

            <DesktopCarousel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={onCategoryChange}
              canScrollLeft={canScrollLeft}
              canScrollRight={canScrollRight}
              scrollContainerRef={scrollContainerRef}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryFilter;
